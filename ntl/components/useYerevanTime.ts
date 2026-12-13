"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

/** Current day / open state in Yerevan time (UTC+4, no DST). null until mounted to avoid hydration mismatch. */
export function useYerevanTime() {
  const [state, setState] = useState<{ day: number; open: boolean } | null>(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const yvn = new Date(now.getTime() + now.getTimezoneOffset() * 60000 + 4 * 3600000);
      const day = yvn.getDay();
      const mins = yvn.getHours() * 60 + yvn.getMinutes();
      const open =
        (site.workDays as readonly number[]).includes(day) && mins >= toMin(site.opens) && mins < toMin(site.closes);
      setState({ day, open });
    };
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, []);

  return state;
}
