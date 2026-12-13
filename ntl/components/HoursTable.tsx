"use client";

import { useYerevanTime } from "./useYerevanTime";

type Row = { day: number; label: string; value: string };

export default function HoursTable({ rows }: { rows: Row[] }) {
  const t = useYerevanTime();
  return (
    <table className="hours">
      <tbody>
        {rows.map((r) => (
          <tr key={r.day} className={t?.day === r.day ? "is-today" : undefined}>
            <td>{r.label}</td>
            <td>{r.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
