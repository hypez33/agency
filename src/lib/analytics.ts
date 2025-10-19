type AnalyticsEvent =
  | { name: "lead_submitted"; payload: { service: string } }
  | { name: "cta_clicked"; payload: { label: string } }
  | { name: "consent_updated"; payload: { analytics: boolean; comfort: boolean } };

const queue: AnalyticsEvent[] = [];

export function trackEvent(event: AnalyticsEvent) {
  queue.push(event);

  if (queue.length > 64) {
    queue.shift();
  }
}

export function getEvents() {
  return [...queue];
}
