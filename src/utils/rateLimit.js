const STORAGE_KEY = "contact_form_rate";
const MAX_SUBMISSIONS = 3;
const WINDOW_MS = 15 * 60 * 1000;

export function checkRateLimit() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const data = raw ? JSON.parse(raw) : { timestamps: [] };
    const now = Date.now();

    data.timestamps = data.timestamps.filter((t) => now - t < WINDOW_MS);

    if (data.timestamps.length >= MAX_SUBMISSIONS) {
      const oldest = data.timestamps[0];
      const retryAfterMs = WINDOW_MS - (now - oldest);
      return { allowed: false, retryAfterMs };
    }

    return { allowed: true, retryAfterMs: 0 };
  } catch {
    return { allowed: true, retryAfterMs: 0 };
  }
}

export function recordSubmission() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const data = raw ? JSON.parse(raw) : { timestamps: [] };
    const now = Date.now();

    data.timestamps = data.timestamps.filter((t) => now - t < WINDOW_MS);
    data.timestamps.push(now);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // noop
  }
}

export function formatRetryTime(ms) {
  const totalSec = Math.ceil(ms / 1000);
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  if (min > 0) return `${min} min ${sec} sec`;
  return `${sec} sec`;
}
