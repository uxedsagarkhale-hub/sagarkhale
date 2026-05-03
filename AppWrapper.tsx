"use client";

import { usePreloader } from "./PreloaderContext";

export default function AppWrapper({ children }: { children: React.ReactNode }) {
  const { isReady } = usePreloader();

  // Do not mount the main content until the preloader finishes its sequence.
  // This ensures Framer Motion entry animations trigger at the exact right moment.
  if (!isReady) return null;

  return <>{children}</>;
}
