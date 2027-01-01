"use client";

import { useEffect } from "react";

// Старые ссылки из указателя имели вид /works/motifs/#маяки-и-молы.
// Без JS якорь по-прежнему ведёт к соответствующей строке оглавления.
export function LegacyMotifLinks() {
  useEffect(() => {
    function followAnchor() {
      let id: string;
      try {
        id = decodeURIComponent(window.location.hash.slice(1));
      } catch {
        return;
      }
      const link = document.getElementById(id);
      if (link instanceof HTMLAnchorElement && link.hasAttribute("data-motif-link")) {
        window.location.replace(link.href);
      }
    }
    followAnchor();
    window.addEventListener("hashchange", followAnchor);
    return () => window.removeEventListener("hashchange", followAnchor);
  }, []);
  return null;
}
