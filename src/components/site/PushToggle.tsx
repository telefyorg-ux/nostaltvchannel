import { useEffect, useState } from "react";
import { Bell, BellOff, BellRing } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { createSubscription, getExistingSubscription, pushSupported } from "@/lib/push-client";
import { subscribePush, unsubscribePush } from "@/server/push.functions";

export function PushToggle({ compact = false }: { compact?: boolean }) {
  const [state, setState] = useState<"unknown" | "unsupported" | "on" | "off" | "denied">("unknown");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!pushSupported()) { setState("unsupported"); return; }
    if (Notification.permission === "denied") { setState("denied"); return; }
    getExistingSubscription().then((s) => setState(s ? "on" : "off")).catch(() => setState("off"));
  }, []);

  if (state === "unknown" || state === "unsupported") return null;

  async function toggle() {
    setBusy(true);
    try {
      if (state === "on") {
        const s = await getExistingSubscription();
        if (s) { await unsubscribePush({ data: { endpoint: s.endpoint } }); await s.unsubscribe(); }
        setState("off"); toast("Notificações desativadas.");
      } else {
        const sub = await createSubscription();
        await subscribePush({ data: { ...sub, userAgent: navigator.userAgent.slice(0, 300) } });
        setState("on"); toast.success("Pronto! Você receberá os alertas do NostalTV.");
      }
    } catch (e) {
      if (Notification.permission === "denied") setState("denied");
      toast.error(e instanceof Error ? e.message : "Não foi possível alterar as notificações.");
    } finally { setBusy(false); }
  }

  const label = state === "on" ? "Alertas ativados" : state === "denied" ? "Alertas bloqueados" : "Ativar alertas";
  const Icon = state === "on" ? BellRing : state === "denied" ? BellOff : Bell;
  return (
    <Button variant={state === "on" ? "secondary" : "ghost"} size={compact ? "icon" : "default"} onClick={toggle} disabled={busy || state === "denied"} aria-label={label} title={label}>
      <Icon className={state === "on" ? "text-signal" : ""} />{!compact && label}
    </Button>
  );
}
