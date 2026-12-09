import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/minha-conta")({
  head: () => ({ meta: [
    { title: "Minha conta — NostalTV" }, { name: "description", content: "Sua conta no NostalTV." },
    { property: "og:title", content: "Minha conta — NostalTV" }, { property: "og:description", content: "Sua conta." },
  ] }),
  component: Account,
});

function Account() {
  const { user, displayName, signOut, loading } = useAuth();
  const nav = useNavigate();
  if (loading) return null;
  if (!user) return <div className="p-10 text-center"><Link to="/entrar" className="text-primary">Entre para ver sua conta</Link></div>;
  return (
    <div>
      <PageHeader title="Minha conta">{displayName} · {user.email}</PageHeader>
      <div className="mx-auto max-w-7xl px-4"><Button variant="secondary" onClick={async () => { await signOut(); nav({ to: "/", replace: true }); }}>Sair</Button></div>
    </div>
  );
}
