import { useEffect } from "react";
import { study } from "./store";

export function useStudyTime(active: boolean) {
  useEffect(() => {
    if (!active) return;
    let last = Date.now();
    let until = document.hidden ? last : last + 120_000;
    function flush() {
      const now = Date.now();
      study(Math.floor((Math.min(now, until) - last) / 1000));
      last = now;
    }
    function resume() {
      const now = Date.now();
      if (now > until) flush();
      until = now + 120_000;
    }
    function visibility() {
      flush();
      until = last + (document.hidden ? 0 : 120_000);
    }
    const timer = window.setInterval(flush, 15_000);
    const events = ["pointerdown", "keydown", "scroll"];
    events.forEach(event => window.addEventListener(event, resume));
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("pagehide", flush);
    return () => {
      window.clearInterval(timer);
      events.forEach(event => window.removeEventListener(event, resume));
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [active]);
}
