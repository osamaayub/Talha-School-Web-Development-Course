import { useEffect, useState } from "react";

/** useState that is saved to localStorage under `key`. */
export function useStoredState<T>(
  key: string,
  getInitial: () => T,
  isValid: (value: unknown) => value is T,
) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "null");
      if (isValid(saved)) return saved;
    } catch {
      // Missing, blocked or corrupt storage: use the initial value.
    }
    return getInitial();
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage is full or blocked; the app still works for this visit.
    }
  }, [key, value]);

  return [value, setValue] as const;
}
