export interface AnalyticsEventPayload {
  action: string;
  section: string;
  label?: string;
}

/**
 * Privacy-conscious, analytics-ready event dispatcher.
 * Emits local CustomEvents (`aarti:interaction`) that can be wired to
 * an approved analytics provider once consent/configuration is in place.
 * Does not load external tracking scripts or store personal data.
 */
export function trackCtaClick(payload: AnalyticsEventPayload): void {
  if (typeof window === 'undefined') return;

  try {
    const event = new CustomEvent('aarti:interaction', {
      detail: {
        ...payload,
        timestamp: new Date().toISOString(),
      },
    });
    window.dispatchEvent(event);
  } catch {
    // Non-blocking fallback
  }
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/919049931713?text=${encodeURIComponent(message)}`;
}
