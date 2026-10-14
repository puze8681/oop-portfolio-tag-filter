type PreferenceKey = "theme" | "language";

// Optional browser storage must never prevent the portfolio from rendering.
export function readPreference(key: PreferenceKey): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch (error) {
    console.warn(`[preferences:${key}:read] Browser storage unavailable.`, error);
    return null;
  }
}

export function writePreference(key: PreferenceKey, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch (error) {
    console.warn(`[preferences:${key}:write] Preference not persisted.`, error);
  }
}
