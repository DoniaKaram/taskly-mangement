
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const ONE_MONTH = 30 * 24 * 60 * 60 * 1000;

let rememberMeEnabled = false;

const authStorage = {
  getItem(key: string): string | null {
    const localValue = localStorage.getItem(key);

    if (localValue) {
      try {
        const stored = JSON.parse(localValue);

        if (stored.__rememberMe === true) {
          if (Date.now() > stored.expiresAt) {
            localStorage.removeItem(key);
            return null;
          }

          return stored.value;
        }
      } catch {
        // Support previously stored Supabase sessions
      }

      return localValue;
    }

    return sessionStorage.getItem(key);
  },

  setItem(key: string, value: string): void {
    if (rememberMeEnabled) {
      const existing = localStorage.getItem(key);
      let expiresAt = Date.now() + ONE_MONTH;

      if (existing) {
        try {
          const stored = JSON.parse(existing);

          if (stored.__rememberMe === true) {
            expiresAt = stored.expiresAt;
          }
        } catch {
          // Start a new one-month period
        }
      }

      localStorage.setItem(
        key,
        JSON.stringify({
          __rememberMe: true,
          value,
          expiresAt,
        })
      );

      sessionStorage.removeItem(key);
    } else {
      localStorage.removeItem(key);
      sessionStorage.setItem(key, value);
    }
  },

  removeItem(key: string): void {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  },
};

export function setRememberMe(enabled: boolean) {
  rememberMeEnabled = enabled;
}

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    storage: authStorage,
    persistSession: true,
    autoRefreshToken: true,
  },
});

