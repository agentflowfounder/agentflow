import { useEffect, useState } from "react";

type Look = "dark" | "silver" | "premium";

const looks: { id: Look; label: string }[] = [
  { id: "dark", label: "1 Dark serif" },
  { id: "silver", label: "2 Silver studio" },
  { id: "premium", label: "3 Premium silver" },
];

const notes: Record<Look, string> = {
  dark: "A quiet, bookish look with warm accents.",
  silver: "A light, calm look with large clear type.",
  premium: "Premium preview: a taste of fully custom design, available as an upgrade.",
};

// A small bar on every page of the private preview: privacy promise plus a way to switch looks.
export function LookBar() {
  const [look, setLook] = useState<Look>("dark");

  useEffect(() => {
    const t = document.documentElement.getAttribute("data-theme");
    if (t === "dark" || t === "silver" || t === "premium") setLook(t);
  }, []);

  const choose = (next: Look) => {
    setLook(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("look", next);
    } catch {
      /* private mode: the look still changes for this visit */
    }
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("look", next);
      window.history.replaceState(window.history.state, "", url.toString());
    } catch {
      /* ignore */
    }
  };

  return (
    <div role="region" aria-label="Private preview and look picker" style={{ background: "#0b0b0d", color: "#f1efe9", fontSize: 14, lineHeight: 1.4 }}>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2">
        <p style={{ margin: 0, maxWidth: "46rem" }}>
          <strong>Private preview.</strong> Only people with this link can see it, it is hidden from search engines, and you stay in control of every photo and word.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <span style={{ opacity: 0.8 }}>Try another look:</span>
          {looks.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => choose(l.id)}
              aria-pressed={look === l.id}
              style={{
                minHeight: 36,
                padding: "4px 12px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,.45)",
                background: look === l.id ? "#f1efe9" : "transparent",
                color: look === l.id ? "#0b0b0d" : "#f1efe9",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {l.label}
            </button>
          ))}
        </div>
        <p style={{ margin: 0, width: "100%", opacity: 0.75, fontSize: 13 }}>{notes[look]}</p>
      </div>
    </div>
  );
}
