import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { settingsQuery } from "@/lib/queries";
import { LiveSection } from "@/components/home/LiveSection";
import { CtaBanner, HomeFaq, HomeHero, WhyWatch } from "@/components/home/HomeSections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NostalTV Channel Site — TV Online ao Vivo" },
      { name: "description", content: "Canais de TV online ao vivo, filmes e entretenimento em um catálogo organizado. É só entrar e assistir." },
      { property: "og:title", content: "NostalTV Channel Site — TV Online ao Vivo" },
      { property: "og:description", content: "Canais de TV online ao vivo em um só lugar." },
    ],
  }),
  component: Home,
});

function Home() {
  const { data: settings } = useQuery(settingsQuery);

  return (
    <div>
      {settings?.announcement && (
        <div className="border-b border-border bg-secondary/60 px-4 py-2 text-center text-sm">{settings.announcement}</div>
      )}
      <LiveSection />
      <HomeHero />
      <WhyWatch />
      <CtaBanner />
      <HomeFaq />
    </div>
  );
}
