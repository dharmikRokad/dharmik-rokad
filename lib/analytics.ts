export type AnalyticsEventName =
  | "cta_nav_talk"
  | "cta_hero_work"
  | "card_expand"
  | "work_row_open"
  | "faq_open"
  | "form_start"
  | "form_submit"
  | "form_error"
  | "resume_download"
  | "hot_reload_used";

export function trackEvent(
  name: AnalyticsEventName,
  props?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return;
  try {
    const win = window as unknown as {
      plausible?: (event: string, options?: { props?: Record<string, unknown> }) => void;
      va?: (type: "event", options: { name: string; data?: Record<string, unknown> }) => void;
    };
    if (typeof win.plausible === "function") {
      win.plausible(name, props ? { props } : undefined);
    }
    if (typeof win.va === "function") {
      win.va("event", { name, data: props });
    }
  } catch {
    // Analytics must never throw
  }
}
