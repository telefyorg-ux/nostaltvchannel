import { useState } from "react";
import { Columns2, Square } from "lucide-react";
import { VideoPlayer, type Source } from "./VideoPlayer";
import { Button } from "@/components/ui/button";

export type PlayableChannel = {
  name: string; logo_url: string | null;
  source_type: string; source_url: string;
  secondary_source_type: string | null; secondary_source_url: string | null;
};

export function ChannelPlayer({ channel }: { channel: PlayableChannel }) {
  const primary: Source = { type: channel.source_type === "iframe" ? "iframe" : "hls", url: channel.source_url };
  const secondary: Source | null = channel.secondary_source_url
    ? { type: channel.secondary_source_type === "iframe" ? "iframe" : "hls", url: channel.secondary_source_url } : null;
  const [split, setSplit] = useState(!!secondary);
  return (
    <div className="space-y-3">
      {secondary && split ? (
        <div className="grid gap-3 md:grid-cols-2">
          <VideoPlayer source={primary} title={`${channel.name} — sinal 1`} />
          <VideoPlayer source={secondary} title={`${channel.name} — sinal 2`} />
        </div>
      ) : (
        <VideoPlayer source={primary} title={channel.name} />
      )}
      {secondary && (
        <Button size="sm" variant="secondary" onClick={() => setSplit((s) => !s)}>
          {split ? <><Square /> Ver um sinal</> : <><Columns2 /> Tela dividida</>}
        </Button>
      )}
    </div>
  );
}
