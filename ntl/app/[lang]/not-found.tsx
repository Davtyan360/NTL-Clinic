import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section" style={{ textAlign: "center", minHeight: "70vh", display: "grid", placeItems: "center" }}>
      <div className="container">
        <p className="eyebrow">404</p>
        <h1>Էջը չի գտնվել · Страница не найдена · Page not found</h1>
        <p style={{ marginTop: 24, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/hy" className="btn btn--primary">Գլխավոր</Link>
          <Link href="/ru" className="btn btn--ghost">Главная</Link>
          <Link href="/en" className="btn btn--ghost">Home</Link>
        </p>
      </div>
    </main>
  );
}
