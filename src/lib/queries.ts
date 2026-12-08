import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const categoriesQuery = queryOptions({
  queryKey: ["categories"],
  queryFn: async () => (await supabase.from("categories").select("*").order("sort_order")).data ?? [],
});
export const channelsQuery = queryOptions({
  queryKey: ["channels", "active"],
  queryFn: async () => {
    const { data, error } = await supabase.from("channels").select("*, categories(name, slug)").eq("is_active", true).order("sort_order").order("name");
    if (error) throw error;
    return data ?? [];
  },
});
export const settingsQuery = queryOptions({
  queryKey: ["settings"],
  queryFn: async () => (await supabase.from("site_settings").select("*").eq("id", 1).single()).data,
});
export const nowPlayingQuery = queryOptions({
  queryKey: ["programs", "now"],
  queryFn: async () => {
    const now = new Date().toISOString();
    const { data } = await supabase.from("programs").select("*, channels(name, slug, logo_url)").lte("starts_at", now).gt("ends_at", now);
    return data ?? [];
  },
  refetchInterval: 60_000,
});
export const newsCategoriesQuery = queryOptions({
  queryKey: ["news_categories"],
  queryFn: async () => (await supabase.from("news_categories").select("*").order("name")).data ?? [],
});
