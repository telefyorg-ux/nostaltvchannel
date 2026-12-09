import { useEffect, useRef, useState } from "react";
import { AlertTriangle, Maximize, Volume2, VolumeX, Play, Pause } from "lucide-react";

export type Source = { type: "hls" | "iframe"; url: string };

export function VideoPlayer({ source, title, poster }: { source: Source; title: string; poster?: string | null | undefined }) {
  if (!/^https:\/\//i.test(source.url)) return <PlayerError msg="Endereço de transmissão inválido (precisa ser HTTPS)." />;
  if (source.type === "iframe") {
    return (
      <div className="scanlines relative aspect-video w-full overflow-hidden rounded-xl bg-black">
        <iframe src={source.url} title={title} className="absolute inset-0 h-full w-full" allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
          allowFullScreen referrerPolicy="strict-origin-when-cross-origin" sandbox="allow-scripts allow-same-origin allow-presentation allow-popups" />
      </div>
    );
  }
  return <HlsPlayer url={source.url} title={title} poster={poster} />;
}

function HlsPlayer({ url, title, poster }: { url: string; title: string; poster?: string | null | undefined }) {
  const ref = useRef<HTMLVideoElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    setError(null);
    let destroy: (() => void) | undefined;
    let cancelled = false;
    (async () => {
      if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = url;
      } else {
        const { default: Hls } = await import("hls.js");
        if (cancelled) return;
        if (!Hls.isSupported()) { setError("Seu navegador não suporta este formato de vídeo."); return; }
        const hls = new Hls({ lowLatencyMode: true });
        hls.on(Hls.Events.ERROR, (_e, d) => { if (d.fatal) setError("Não foi possível carregar a transmissão agora. Tente novamente em instantes."); });
        hls.loadSource(url);
        hls.attachMedia(video);
        destroy = () => hls.destroy();
      }
      video.play().catch(() => {});
    })();
    return () => { cancelled = true; destroy?.(); };
  }, [url]);

  if (error) return <PlayerError msg={error} />;
  return (
    <div ref={wrap} className="group scanlines relative aspect-video w-full overflow-hidden rounded-xl bg-black">
      <video ref={ref} className="h-full w-full" muted={muted} playsInline poster={poster ?? undefined} aria-label={title}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setError("Falha na reprodução.")} />
      <div className="absolute inset-x-0 bottom-0 z-10 flex items-center gap-2 bg-gradient-to-t from-background/90 to-transparent p-3 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
        <CtrlBtn label={playing ? "Pausar" : "Reproduzir"} onClick={() => (playing ? ref.current?.pause() : ref.current?.play())}>{playing ? <Pause /> : <Play />}</CtrlBtn>
        <CtrlBtn label={muted ? "Ativar som" : "Silenciar"} onClick={() => setMuted((m) => !m)}>{muted ? <VolumeX /> : <Volume2 />}</CtrlBtn>
        <span className="ml-1 truncate text-sm">{title}</span>
        <CtrlBtn label="Tela cheia" className="ml-auto" onClick={() => wrap.current?.requestFullscreen?.()}><Maximize /></CtrlBtn>
      </div>
    </div>
  );
}

function CtrlBtn({ children, label, onClick, className = "" }: { children: React.ReactNode; label: string; onClick: () => void; className?: string }) {
  return <button type="button" aria-label={label} title={label} onClick={onClick} className={`grid h-9 w-9 place-items-center rounded-full bg-secondary/80 hover:bg-primary hover:text-primary-foreground [&_svg]:size-4 ${className}`}>{children}</button>;
}

function PlayerError({ msg }: { msg: string }) {
  return (
    <div className="grid aspect-video w-full place-items-center rounded-xl border border-border bg-card p-6 text-center">
      <div><AlertTriangle className="mx-auto mb-3 h-8 w-8 text-primary" /><p className="text-sm text-muted-foreground">{msg}</p></div>
    </div>
  );
}
