export const VAPID_PUBLIC_KEY = "BNQu1Gm64bo4n37eBMWTsVnvbOPPpUqaZMksusut91R-5HXj1fP3QpX_q6i3ZNYpBHPDgwGKd5jIEYUaMDf9gw8";

export function pushSupported() {
  return typeof window !== "undefined" && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
}

function urlB64ToUint8Array(base64: string) {
  const padding = "=".repeat((4 - (base64.length % 4)) % 4);
  const raw = atob((base64 + padding).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from([...raw].map((c) => c.charCodeAt(0)));
}

export async function getExistingSubscription() {
  if (!pushSupported()) return null;
  const reg = await navigator.serviceWorker.getRegistration("/push-sw.js");
  return (await reg?.pushManager.getSubscription()) ?? null;
}

export async function createSubscription() {
  const permission = await Notification.requestPermission();
  if (permission !== "granted") throw new Error("Permissão negada. Você pode liberar nas configurações do navegador.");
  const reg = await navigator.serviceWorker.register("/push-sw.js");
  await navigator.serviceWorker.ready;
  const sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlB64ToUint8Array(VAPID_PUBLIC_KEY) });
  return sub.toJSON() as { endpoint: string; keys: { p256dh: string; auth: string } };
}
