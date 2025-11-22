// src/components/ScrollToTop.jsx
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Try to scroll the app's main container first (most apps use an inner scrollable 'main')
    const main = document.querySelector("main");

    try {
      if (main) {
        // If the main element is scrollable, reset its scrollTop
        main.scrollTo?.({ top: 0, left: 0, behavior: "instant" });
        main.scrollTop = 0; // fallback
        return;
      }
    } catch (e) {
      // ignore and fall back to window
    }

    // Fallback to window scroll
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
