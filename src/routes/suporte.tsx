import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { PageHeader } from "@/components/site/PageHeader";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const schema = z.object({
  name: z.string().trim().min(1, "Informe seu nome").max(120),
  email: z.string().trim().email("E-mail inválido").max(255),
  subject: z.string().trim().min(1, "Informe o assunto").max(200),
  message: z.string().trim().min(10, "Escreva ao menos 10 caracteres").max(5000),
});

export const Route = createFileRoute("/suporte")({
  head: () => ({ meta: [
    { title: "Suporte — NostalTV" }, { name: "description", content: "Fale com a equipe do NostalTV." },
    { property: "og:title", content: "Suporte — NostalTV" }, { property: "og:description", content: "Envie sua mensagem para a equipe." },
  ] }),
  component: Support,
});

function Support() {
  const { user, displayName } = useAuth();
  const [f, setF] = useState({ name: "", email: "", subject: "", message: "" });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  useEffect(() => { if (user) setF((x) => ({ ...x, name: x.name || displayName, email: x.email || user.email || "" })); }, [user, displayName]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const r = schema.safeParse(f);
    if (!r.success) { toast.error(r.error.issues[0]?.message ?? "Verifique os campos"); return; }
    setBusy(true);
    const { error } = await supabase.from("support_tickets").insert({ ...r.data, user_id: user?.id ?? null });
    setBusy(false);
    if (error) { toast.error("Não foi possível enviar. Tente novamente."); return; }
    setDone(true);
  }

  return (
    <div>
      <PageHeader eyebrow="Suporte" title="Fale com a gente">Respondemos pelo e-mail informado.</PageHeader>
      <div className="mx-auto max-w-xl px-4">
        {done ? (
          <div className="rounded-xl border border-border bg-card p-8 text-center"><CheckCircle2 className="mx-auto h-10 w-10 text-success" /><p className="mt-3 font-semibold">Mensagem enviada!</p><p className="text-sm text-muted-foreground">Responderemos em {f.email}.</p></div>
        ) : (
          <form onSubmit={submit} className="space-y-4 rounded-xl border border-border bg-card p-6">
            {(["name", "email", "subject"] as const).map((k) => (
              <div key={k} className="space-y-1.5"><Label htmlFor={k}>{{ name: "Nome", email: "E-mail", subject: "Assunto" }[k]}</Label>
                <Input id={k} type={k === "email" ? "email" : "text"} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} required /></div>
            ))}
            <div className="space-y-1.5"><Label htmlFor="message">Mensagem</Label><Textarea id="message" rows={6} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} required /></div>
            <Button type="submit" variant="ember" className="w-full" disabled={busy}>{busy ? "Enviando…" : "Enviar mensagem"}</Button>
          </form>
        )}
      </div>
    </div>
  );
}
