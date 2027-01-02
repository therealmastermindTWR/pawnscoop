"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const IntroContext = createContext<{ ready: boolean }>({ ready: true });

/** Starts the hero entrance animations as soon as the page is interactive. */
export function IntroProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return <IntroContext.Provider value={{ ready }}>{children}</IntroContext.Provider>;
}

export const useIntro = () => useContext(IntroContext);
