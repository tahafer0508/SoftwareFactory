export function getAuthToken() {
  try {
    const stored = window.localStorage.getItem('auth');
    if (!stored) return null;
    const parsed = JSON.parse(stored);
    return parsed.token || null;
  } catch (e) {
    return null;
  }
}
