import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

type AuthState = {
  loading: boolean;
  session: Session | null;
  user: User | null;
  roles: string[];
  isAdmin: boolean;
  isStaff: boolean;
  displayName: string;
  refreshRoles: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<Session | null>(null);
  const [roles, setRoles] = useState<string[]>([]);
  const [displayName, setDisplayName] = useState("");

  async function loadExtras(uid: string | undefined) {
    if (!uid) { setRoles([]); setDisplayName(""); return; }
    const [{ data: r }, { data: p }] = await Promise.all([
      supabase.from("user_roles").select("role").eq("user_id", uid),
      supabase.from("profiles").select("display_name").eq("id", uid).maybeSingle(),
    ]);
    setRoles((r ?? []).map((x) => x.role));
    setDisplayName(p?.display_name ?? "");
  }

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((event, s) => {
      setSession(s);
      if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED" || event === "INITIAL_SESSION") {
        setTimeout(() => { void loadExtras(s?.user.id).finally(() => setLoading(false)); }, 0);
      }
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const user = session?.user ?? null;
  const value: AuthState = {
    loading, session, user, roles,
    isAdmin: roles.includes("admin"),
    isStaff: roles.includes("admin") || roles.includes("editor"),
    displayName: displayName || user?.email?.split("@")[0] || "",
    refreshRoles: () => loadExtras(user?.id),
    signOut: async () => { await supabase.auth.signOut(); },
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
