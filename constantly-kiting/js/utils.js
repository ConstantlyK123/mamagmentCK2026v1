/* ════════════════════════════════════════════════
   utils.js — Helper functions & hooks
════════════════════════════════════════════════ */

const R = n => `R${Number(n || 0).toLocaleString("en-ZA")}`;

const d2y = d =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const mName = d => d.toLocaleString("en-ZA", { month: "long", year: "numeric" });

const getSeason = s => {
  if (!s) return "Not set";
  const d = new Date(s), y = d.getFullYear(), m = d.getMonth() + 1;
  return m >= 3 ? `${y}/${y + 1}` : `${y - 1}/${y}`;
};

const today = () => new Date().toISOString().slice(0, 10);

const uid = () => Date.now() + Math.floor(Math.random() * 9999);

function get3M(pd, off) {
  const b = new Date(pd || today());
  b.setDate(1);
  b.setMonth(b.getMonth() + off);
  return [0, 1, 2].map(i => {
    const d = new Date(b);
    d.setMonth(b.getMonth() + i);
    return d;
  });
}

function csvDl(title, header, rows) {
  const csv = [header, ...rows]
    .map(r => r.map(c => `"${String(c ?? "").replaceAll('"', '""')}"`).join(","))
    .join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = `${title}-${today()}.csv`;
  a.click();
}

/* localStorage persistence hook */
function usePersist(key, init) {
  const { useState, useEffect } = React;
  const [val, setVal] = useState(() => {
    try {
      const s = localStorage.getItem(key);
      return s ? JSON.parse(s) : init;
    } catch { return init; }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }, [key, val]);
  return [val, setVal];
}
