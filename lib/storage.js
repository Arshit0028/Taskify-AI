export const STORAGE_KEYS = {
  tasks: "taskify:tasks",
  legacyTasks: "todos",
  theme: "taskify:theme",
};

export function readJSON(key, fallback) {
  if (typeof window === "undefined") return { value: fallback, error: null };
  try {
    const raw = window.localStorage.getItem(key);
    if (raw == null) return { value: fallback, error: null };
    return { value: JSON.parse(raw), error: null };
  } catch (error) {
    return { value: fallback, error };
  }
}

export function writeJSON(key, value) {
  if (typeof window === "undefined") return null;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return null;
  } catch (error) {
    return error;
  }
}

export function readString(key) {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeString(key, value) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, value);
  } catch {}
}
