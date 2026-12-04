import { useUi } from "./ui";

export const TOAST_MS = 2400;
let timer: ReturnType<typeof setTimeout> | undefined;
let seq = 0;

/** Toont een melding (role="status") gedurende 2,4 seconden. */
export function showToast(message: string) {
  if (timer) clearTimeout(timer);
  useUi.setState({ toast: { id: ++seq, message } });
  timer = setTimeout(() => useUi.setState({ toast: null }), TOAST_MS);
}
