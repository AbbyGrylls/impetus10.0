"use client";
import { useEffect, useState } from "react";

// On the home page, wait for the intro to finish. Elsewhere, show at once.
export default function useIntroDone(path) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const check = () => setDone(path !== "/" || !!document.querySelector("[data-done]"));
    const observer = new MutationObserver(check);
    observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-done"] });
    check();
    return () => observer.disconnect();
  }, [path]);
  return done;
}
