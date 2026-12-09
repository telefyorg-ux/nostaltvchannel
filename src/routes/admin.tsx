import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({ meta: [
    { title: "Painel — NostalTV" }, { name: "description", content: "Painel administrativo do NostalTV." },
    { property: "og:title", content: "Painel — NostalTV" }, { property: "og:description", content: "Painel administrativo." },
    { name: "robots", content: "noindex" },
  ] }),
  component: Admin,
});

function Admin() {
  const { isStaff, loading } = useAuth();
  if (loading) return null;
  if (!isStaff) return <p className="p-10 text-center text-muted-foreground">Acesso restrito à equipe.</p>;
  return <PageHeader title="Painel administrativo">As telas de gerenciamento ainda estão em construção.</PageHeader>;
}
