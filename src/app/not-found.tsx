import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ minHeight: "70vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, padding: 32 }}>
      <h1 style={{ fontSize: 48, fontWeight: 600, letterSpacing: "-0.02em", margin: 0 }}>404</h1>
      <p style={{ color: "var(--mid)" }}>Esta página não existe / This page doesn’t exist.</p>
      <Link className="btn" href="/">Home</Link>
    </main>
  );
}
