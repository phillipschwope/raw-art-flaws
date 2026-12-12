"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";

interface MenuContextValue {
  open: boolean;
  toggle: () => void;
  close: () => void;
}

const MenuContext = createContext<MenuContextValue | null>(null);

export function MenuProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // The route the menu was opened on is stored alongside the flag, so
  // "navigating closes the menu" is derived rather than synchronised in an
  // effect. Back/forward and any link outside the overlay are covered too.
  const [state, setState] = useState({ open: false, path: pathname });
  const open = state.open && state.path === pathname;

  const close = useCallback(() => setState({ open: false, path: pathname }), [pathname]);
  const toggle = useCallback(
    () => setState((prev) => ({ open: !(prev.open && prev.path === pathname), path: pathname })),
    [pathname],
  );

  // Escape closes from anywhere, including from inside the overlay.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  // Lock the page behind the overlay without letting the layout jump.
  // scrollbar-gutter: stable on <html> already reserves the track.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const value = useMemo(() => ({ open, toggle, close }), [open, toggle, close]);

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
}

export function useMenu(): MenuContextValue {
  const context = useContext(MenuContext);
  if (!context) throw new Error("useMenu must be used inside <MenuProvider>");
  return context;
}
