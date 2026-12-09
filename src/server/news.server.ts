// Server-only news pipeline. Import dynamically from inside server handlers.
import { XMLParser } from "fast-xml-parser";
import { generateChatCompletion } from "@lovable.dev/ai-gateway";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { slugify } from "@/lib/format";

type Admin = SupabaseClient<Database>;
type Item = { title: string; url: string; summary: string | null; image: string | null; publishedAt: string | null };

const strip = (s: unknown) => String(s ?? "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();
const asArr = <T,>(x: T | T[] | undefined): T[] => (x === undefined ? [] : Array.isArray(x) ? x : [x]);
const text = (x: unknown): string => (typeof x === "object" && x !== null ? String((x as Record<string, unknown>)["#text"] ?? "") : String(x ?? ""));

export function normalizeTitle(t: string) {
  return t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
}
async function fingerprint(t: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(normalizeTitle(t)));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function parseFeed(xml: string): Item[] {
  const p = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_" });
  const doc = p.parse(xml) as Record<string, any>;
  const rssItems = asArr(doc?.["rss"]?.channel?.item);
  if (rssItems.length) {
    return rssItems.map((it: any) => ({
      title: strip(text(it.title)),
      url: String(text(it.link) || it.guid?.["#text"] || it.guid || "").trim(),
      summary: strip(text(it.description)).slice(0, 1200) || null,
      image: it.enclosure?.["@_url"] ?? it["media:content"]?.["@_url"] ?? it["media:thumbnail"]?.["@_url"] ?? null,
      publishedAt: it.pubDate ? new Date(it.pubDate).toISOString() : null,
    }));
  }
  const entries = asArr(doc?.["feed"]?.entry);
  return entries.map((e: any) => {
    const links = asArr(e.link);
    const link = links.find((l: any) => !l["@_rel"] || l["@_rel"] === "alternate") ?? links[0];
    return {
      title: strip(text(e.title)),
      url: String(link?.["@_href"] ?? "").trim(),
      summary: strip(text(e.summary ?? e.content)).slice(0, 1200) || null,
      image: null,
      publishedAt: e.updated || e.published ? new Date(e.updated ?? e.published).toISOString() : null,
    };
  });
}

export function parseJsonApi(json: any): Item[] {
  const list: any[] = json?.articles ?? json?.results ?? json?.data ?? json?.items ?? (Array.isArray(json) ? json : []);
  return list.map((a) => ({
    title: strip(a.title),
    url: String(a.url ?? a.link ?? "").trim(),
    summary: strip(a.description ?? a.summary ?? a.content ?? "").slice(0, 1200) || null,
    image: a.urlToImage ?? a.image ?? a.image_url ?? null,
    publishedAt: a.publishedAt ?? a.pubDate ?? a.published_at ?? null,
  }));
}

async function aiRewrite(item: Item, categories: { id: string; slug: string; name: string }[], instructions: string) {
  const res = await generateChatCompletion({
    model: "openai/gpt-6-astra",
    messages: [
      { role: "system", content: `Você é editor de um portal de notícias. ${instructions} Nunca invente fatos além do texto fornecido. Responda APENAS com JSON: {"title": string (até 90 caracteres), "summary": string (2 a 3 frases), "category": um destes slugs: ${categories.map((c) => c.slug).join(", ")}}` },
      { role: "user", content: `Título original: ${item.title}\nTexto: ${item.summary ?? "(sem texto)"}` },
    ],
  });
  const raw = String((res as any).choices?.[0]?.message?.content ?? "");
  const m = raw.match(/\{[\s\S]*\}/);
  if (!m) return null;
  const parsed = JSON.parse(m[0]) as { title?: string; summary?: string; category?: string };
  return {
    title: (parsed.title || item.title).slice(0, 200),
    summary: parsed.summary ?? item.summary,
    categoryId: categories.find((c) => c.slug === parsed.category)?.id ?? null,
  };
}

export async function runNewsFetch(admin: Admin, opts: { sourceId?: string } = {}) {
  const { data: settings } = await admin.from("site_settings").select("*").eq("id", 1).single();
  let q = admin.from("news_sources").select("*").eq("is_active", true);
  if (opts.sourceId) q = admin.from("news_sources").select("*").eq("id", opts.sourceId);
  const { data: sources } = await q;
  const { data: cats } = await admin.from("news_categories").select("id, slug, name");
  const report: { source: string; found: number; added: number; error?: string }[] = [];
  const publishedIds: string[] = [];

  for (const src of sources ?? []) {
    try {
      let url = src.url;
      if (src.api_key_secret) {
        const key = process.env[src.api_key_secret];
        if (!key) throw new Error(`Segredo ${src.api_key_secret} não configurado`);
        url = url.replace("{API_KEY}", encodeURIComponent(key));
      }
      const res = await fetch(url, { headers: { "user-agent": "NostalTV-News/1.0", accept: "application/rss+xml, application/atom+xml, application/json, text/xml, */*" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const body = await res.text();
      const items = (src.kind === "json_api" ? parseJsonApi(JSON.parse(body)) : parseFeed(body))
        .filter((i) => i.title && /^https?:\/\//.test(i.url)).slice(0, 25);

      let added = 0;
      for (const item of items) {
        const fp = await fingerprint(item.title);
        const [{ data: d1 }, { data: d2 }] = await Promise.all([
          admin.from("news_articles").select("id").eq("original_url", item.url).limit(1),
          admin.from("news_articles").select("id").eq("fingerprint", fp).limit(1),
        ]);
        if (d1?.length || d2?.length) continue;
        let title = item.title, summary = item.summary, categoryId = src.default_category_id, aiOk = false;
        if (settings?.ai_enabled && cats?.length) {
          try {
            const ai = await aiRewrite(item, cats, settings.ai_instructions);
            if (ai) { title = ai.title; summary = ai.summary; categoryId = ai.categoryId ?? categoryId; aiOk = true; }
          } catch (e) { console.error("AI rewrite failed", e); }
        }
        const publish = !!settings?.auto_publish_news;
        const slug = `${slugify(title)}-${fp.slice(0, 6)}`;
        const { data: ins, error } = await admin.from("news_articles").insert({
          source_id: src.id, source_name: src.name, original_url: item.url, original_title: item.title, fingerprint: fp, slug,
          title, summary, image_url: item.image && /^https:\/\//.test(item.image) ? item.image : null, category_id: categoryId,
          ai_processed: aiOk, source_published_at: item.publishedAt && !isNaN(Date.parse(item.publishedAt)) ? new Date(item.publishedAt).toISOString() : null,
          status: publish ? "published" : "draft", published_at: publish ? new Date().toISOString() : null,
        }).select("id").single();
        if (error) { if (error.code !== "23505") console.error(error); continue; }
        added++;
        if (publish && ins) publishedIds.push(ins.id);
      }
      await admin.from("news_sources").update({ last_fetched_at: new Date().toISOString(), last_error: null }).eq("id", src.id);
      report.push({ source: src.name, found: items.length, added });
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      await admin.from("news_sources").update({ last_fetched_at: new Date().toISOString(), last_error: msg }).eq("id", src.id);
      report.push({ source: src.name, found: 0, added: 0, error: msg });
    }
  }

  if (settings?.auto_push_on_publish && publishedIds.length) {
    const { sendPushToAll } = await import("./push.server");
    const { data: arts } = await admin.from("news_articles").select("id, title, slug").in("id", publishedIds).limit(3);
    for (const a of arts ?? []) {
      await sendPushToAll(admin, { title: "NostalTV Notícias", body: a.title, url: `/noticias/${a.slug}`, articleId: a.id, trigger: "auto" }).catch(console.error);
    }
  }
  return report;
}

export async function rewriteArticleWithAI(admin: Admin, id: string) {
  const { data: a } = await admin.from("news_articles").select("*").eq("id", id).single();
  if (!a) throw new Error("Notícia não encontrada");
  const { data: cats } = await admin.from("news_categories").select("id, slug, name");
  const { data: settings } = await admin.from("site_settings").select("ai_instructions").eq("id", 1).single();
  const ai = await aiRewrite({ title: a.original_title, url: a.original_url, summary: a.summary, image: null, publishedAt: null }, cats ?? [], settings?.ai_instructions ?? "");
  if (!ai) throw new Error("A IA não retornou um resultado válido");
  await admin.from("news_articles").update({ title: ai.title, summary: ai.summary, category_id: ai.categoryId ?? a.category_id, ai_processed: true }).eq("id", id);
  return ai;
}
