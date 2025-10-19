"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

type ModalKey = "contact" | "login";

type ModalContextValue = {
  isOpen: (key: ModalKey) => boolean;
  open: (key: ModalKey) => void;
  close: (key: ModalKey) => void;
};

const ModalContext = createContext<ModalContextValue | undefined>(undefined);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [registry, setRegistry] = useState<Record<ModalKey, boolean>>({
    contact: false,
    login: false,
  });

  const open = useCallback((key: ModalKey) => {
    setRegistry((prev) => ({ ...prev, [key]: true }));
  }, []);

  const close = useCallback((key: ModalKey) => {
    setRegistry((prev) => ({ ...prev, [key]: false }));
  }, []);

  const isOpen = useCallback((key: ModalKey) => registry[key], [registry]);

  const value = useMemo(() => ({ isOpen, open, close }), [isOpen, open, close]);

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
}

export function useModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModal must be used within ModalProvider");
  }
  return context;
}
