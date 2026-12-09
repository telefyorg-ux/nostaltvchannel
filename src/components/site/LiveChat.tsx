import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { LogIn, MessageSquare, Send, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { fmtTime } from "@/lib/format";

type Msg = { id: string; user_id: string; display_name: string; body: string; created_at: string };

export function LiveChat({ channelId }: { channelId: string }) {
  const { user, displayName, isStaff } = useAuth();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    supabase.from("chat_messages").select("*").eq("channel_id", channelId).order("created_at", { ascending: false }).limit(50)
      .then(({ data }) => { if (active) setMsgs((data ?? []).reverse()); });
    const ch = supabase.channel(`chat-${channelId}-${Math.random().toString(36).slice(2)}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "chat_messages", filter: `channel_id=eq.${channelId}` }, (p) => {
        if (p.eventType === "INSERT") setMsgs((m) => [...m.slice(-99), p.new as Msg]);
        if (p.eventType === "DELETE") setMsgs((m) => m.filter((x) => x.id !== (p.old as Msg).id));
      }).subscribe();
    return () => { active = false; supabase.removeChannel(ch); };
  }, [channelId]);

  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight }); }, [msgs]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const body = text.trim();
    if (!user || !body) return;
    setText("");
    const { error } = await supabase.from("chat_messages").insert({ channel_id: channelId, user_id: user.id, display_name: displayName || "Espectador", body: body.slice(0, 500) });
    if (error) { toast.error("Mensagem não enviada."); setText(body); }
  }

  return (
    <aside className="flex h-[420px] flex-col rounded-2xl border border-border bg-card/55 lg:h-auto">
      <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
        <h2 className="flex items-center gap-2 text-sm font-bold"><MessageSquare className="h-4 w-4 text-signal" aria-hidden="true" /> Chat ao vivo</h2>
        <p className="text-xs text-muted-foreground">{msgs.length} mensagens</p>
      </div>
      <div ref={box} className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
        {msgs.length === 0 && <p className="text-center text-muted-foreground">Seja o primeiro a comentar.</p>}
        {msgs.map((m) => (
          <div key={m.id} className="group">
            <span className="font-semibold text-signal">{m.display_name}</span> <span className="font-mono text-[10px] text-muted-foreground">{fmtTime(m.created_at)}</span>
            {(isStaff || m.user_id === user?.id) && (
              <button onClick={() => supabase.from("chat_messages").delete().eq("id", m.id)} className="ml-1 hidden text-muted-foreground hover:text-destructive group-hover:inline" aria-label="Apagar mensagem"><Trash2 className="inline h-3 w-3" /></button>
            )}
            <p className="break-words">{m.body}</p>
          </div>
        ))}
      </div>
      {user ? (
        <form onSubmit={send} className="flex gap-2 border-t border-border p-3">
          <Input value={text} onChange={(e) => setText(e.target.value)} maxLength={500} placeholder="Escreva uma mensagem" aria-label="Mensagem" />
          <Button type="submit" size="icon" variant="ember" aria-label="Enviar"><Send /></Button>
        </form>
      ) : (
        <div className="border-t border-border p-3">
          <Link to="/entrar" className="flex h-9 items-center justify-center gap-2 rounded-xl border border-border text-xs font-medium transition-colors hover:bg-secondary">
            <LogIn className="h-4 w-4" aria-hidden="true" /> Entrar para participar
          </Link>
        </div>
      )}
    </aside>
  );
}
