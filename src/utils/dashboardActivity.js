// No optimistic counter: the committed database completion is the only source of truth.
export const ACTIVITY_CHANGED = "prepfriend:activity-changed";
export function invalidateDashboardActivity() {
  window.dispatchEvent(new Event(ACTIVITY_CHANGED));
}
