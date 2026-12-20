import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import ValuOrb from "@/components/ValuOrb";

export default function NotFound() {
  useEffect(() => {
    document.title = "Page not found — Valu";
  }, []);

  return (
    <main className="valu-hub-site" style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "2rem", textAlign: "center" }}>
      <div style={{ maxWidth: 460, display: "grid", justifyItems: "center", gap: "1.25rem" }}>
        <ValuOrb size={160} />
        <h1 style={{ fontSize: "2rem", fontWeight: 900, color: "#4f4f4f", margin: 0 }}>This page doesn’t exist.</h1>
        <p style={{ color: "rgba(79,79,79,.75)", lineHeight: 1.6, margin: 0 }}>
          The link may be old or mistyped. Start from the Valu home page, or go straight to one of the apps.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: ".75rem", justifyContent: "center" }}>
          <a className="button button-primary" href="/">Valu home <ArrowRight size={15} /></a>
          <a className="button button-outline" href="/groceries/">Groceries</a>
          <a className="button button-outline" href="/finance/">Finance</a>
        </div>
      </div>
    </main>
  );
}
