"use client";

import { useYerevanTime } from "./useYerevanTime";

export default function OpenStatus({ open, closed, hours }: { open: string; closed: string; hours: string }) {
  const t = useYerevanTime();
  const cls = t ? (t.open ? " is-open" : " is-closed") : "";
  return (
    <div className={`status${cls}`} aria-live="polite">
      <span className="status__dot" />
      {t && <span className="status__text">{t.open ? open : closed}</span>}
      <span className="status__hours">{hours}</span>
    </div>
  );
}
