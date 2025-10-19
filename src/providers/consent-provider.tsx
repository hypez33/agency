"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { consentSchema, type ConsentPreferences } from "@/lib/validations";
import { trackEvent } from "@/lib/analytics";

const STORAGE_KEY = "sicko-media-consent";

type ConsentContextValue = {
  consent: ConsentPreferences;
  update: (value: ConsentPreferences) => void;
  isReady: boolean;
  hasStoredValue: boolean;
};

const ConsentContext = createContext<ConsentContextValue | undefined>(undefined);

const defaultConsent: ConsentPreferences = {
  necessary: true,
  comfort: false,
  analytics: false,
};

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsent] = useState<ConsentPreferences>(defaultConsent);
  const [isReady, setReady] = useState(false);
  const [hasStoredValue, setHasStoredValue] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = consentSchema.safeParse(JSON.parse(stored));
        if (parsed.success) {
          setConsent(parsed.data);
          setHasStoredValue(true);
        }
      }
    } catch (error) {
      console.warn("[consent] unable to parse stored consent", error);
    } finally {
      setReady(true);
    }
  }, []);

  const update = (value: ConsentPreferences) => {
    setConsent(value);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    setHasStoredValue(true);
    trackEvent({
      name: "consent_updated",
      payload: { analytics: value.analytics, comfort: value.comfort },
    });
  };

  const memo = useMemo(
    () => ({ consent, update, isReady, hasStoredValue }),
    [consent, hasStoredValue, isReady],
  );

  return <ConsentContext.Provider value={memo}>{children}</ConsentContext.Provider>;
}

export function useConsent() {
  const context = useContext(ConsentContext);
  if (!context) {
    throw new Error("useConsent must be used within ConsentProvider");
  }
  return context;
}
