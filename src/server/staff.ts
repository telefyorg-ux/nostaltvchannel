import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
export async function assertStaff(supabase: SupabaseClient<Database>, userId: string, adminOnly = false) {
  const { data, error } = await supabase.rpc(adminOnly ? "has_role" : "is_staff", adminOnly ? { _user_id: userId, _role: "admin" } : { _user_id: userId } as never);
  if (error || !data) throw new Error("Acesso restrito à equipe administrativa.");
}
