"use client";

import { useEffect } from "react";

export function Experience({ children, scopeId }: Readonly<{ children: React.ReactNode; scopeId?: string }>) {
  useEffect(() => {
    const root = scopeId ? document.getElementById(scopeId) : document.body;
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pending = "[data-reveal]:not(.is-revealed)";

    const revealAll = () => {
      root.querySelectorAll(pending).forEach((element) => element.classList.add("is-revealed"));
    };

    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12%", threshold: 0.08 },
    );

    const observePending = () => {
      root.querySelectorAll(pending).forEach((element) => observer.observe(element));
    };
    observePending();
    root.setAttribute("data-reveal-ready", "");

    const mutations = new MutationObserver(observePending);
    mutations.observe(root, { childList: true, subtree: true });
    return () => {
      root.removeAttribute("data-reveal-ready");
      mutations.disconnect();
      observer.disconnect();
    };
  }, [scopeId]);

  return <>{children}</>;
}
