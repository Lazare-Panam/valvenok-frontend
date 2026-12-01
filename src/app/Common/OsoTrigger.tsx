"use client";

// Hike SEO Onsite Optimiser, Next.js (App Router) install: the injector in <head>
// runs in manual mode (data-oso-manual), and this component triggers it once
// hydration has finished, so React doesn't overwrite the optimiser's changes.
// window._osoRun() applies changes exactly once; further calls are ignored.
// The retry covers the injector finishing loading after hydration.
import { useEffect } from "react";

declare global {
  interface Window {
    _osoRun?: () => void;
  }
}

function runOso(attempts = 50) {
  if (window._osoRun) return window._osoRun();
  if (attempts > 0) setTimeout(() => runOso(attempts - 1), 100);
}

export default function OsoTrigger() {
  useEffect(() => {
    runOso();
  }, []);
  return null;
}
