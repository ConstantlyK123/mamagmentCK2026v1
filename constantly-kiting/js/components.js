/* ════════════════════════════════════════════════
   components.js — Shared UI primitives & widgets
════════════════════════════════════════════════ */

/* ── Section title with wave ── */
function ST({ c }) {
  return (
    <div>
      <div style={{ fontFamily:"Syne,sans-serif", fontSize:17, fontWeight:700, color:"var(--ink)", marginBottom:4 }}>{c}</div>
      <div className="wave"/>
    </div>
  );
}

/* ── Text / number / date / time input ── */
function Inp({ label, value, onChange, type="text", placeholder="", style={}, disabled=false }) {
  return (
    <label style={{ display:"block" }}>
      {label && <span className="lbl">{label}</span>}
      <input
        type={type}
        value={value ?? ""}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="inp"
        style={style}
        disabled={disabled}
      />
    </label>
  );
}

/* ── Select dropdown ── */
function Sel({ label, value, onChange, options }) {
  return (
    <label style={{ display:"block" }}>
      {label && <span className="lbl">{label}</span>}
      <select value={value ?? ""} onChange={e => onChange(e.target.value)} className="inp" style={{ cursor:"pointer" }}>
        {options.map(o =>
          typeof o === "object"
            ? <option key={o.value} value={o.value}>{o.label}</option>
            : <option key={o}>{o}</option>
        )}
      </select>
    </label>
  );
}

/* ── Checkbox ── */
function Chk({ label, checked, onChange }) {
  return (
    <label style={{ display:"flex", alignItems:"center", gap:8, fontSize:14, cursor:"pointer", userSelect:"none" }}>
      <input type="checkbox" checked={!!checked} onChange={e => onChange(e.target.checked)} style={{ width:16, height:16 }}/>
      <span>{label}</span>
    </label>
  );
}

/* ── Summary line (label / value row) ── */
function SumLine({ label, value, danger=false, big=false }) {
  return (
    <div style={{ display:"flex", justifyContent:"space-between", padding:"9px 0", borderBottom:"1px solid #f1f5f9" }}>
      <span style={{ color:"var(--muted)", fontSize:14 }}>{label}</span>
      <span style={{ fontWeight:big ? 800 : 700, fontSize:big ? 17 : 15, color: danger ? "var(--danger)" : "var(--ink)" }}>{value}</span>
    </div>
  );
}

/* ── Mini stat card ── */
function Mini({ label, value, accent=false, danger=false }) {
  const bg = danger ? "#fef2f2" : accent ? "var(--ol)" : "#f8fafc";
  const bc = danger ? "#fecaca" : accent ? "#bae6fd" : "#e8edf3";
  const tc = danger ? "var(--danger)" : accent ? "var(--od)" : "var(--ink)";
  return (
    <div style={{ background:bg, borderRadius:14, padding:"14px 16px", border:`1.5px solid ${bc}` }}>
      <div style={{ fontSize:11, fontWeight:700, color: danger ? "#b91c1c" : accent ? "var(--od)" : "var(--muted)", textTransform:"uppercase", letterSpacing:".04em", marginBottom:4 }}>{label}</div>
      <div style={{ fontSize:20, fontWeight:800, color:tc, fontFamily:"Syne,sans-serif" }}>{value}</div>
    </div>
  );
}

/* ── Progress bar ── */
function PB({ v, max }) {
  const p = max > 0 ? Math.min(100, Math.round(v / max * 100)) : 0;
  return <div className="pb-bg"><div className="pb-fill" style={{ width:`${p}%` }}/></div>;
}

/* ── Status badge ── */
function SBadge({ s }) {
  const m = { "Confirmed":"b-conf", "Deposit paid":"b-dep", "Completed":"b-comp", "Cancelled":"b-canc", "No-show":"b-nos", "Rescheduled":"b-resc" };
  return <span className={`badge ${m[s] || "b-nos"}`}>{s || "—"}</span>;
}

/* ── Expense type badge ── */
function ExpTypeBadge({ t }) {
  const m = { Income:"b-comp", Expense:"b-canc" };
  return <span className={`badge ${m[t] || "b-nos"}`}>{t}</span>;
}

/* ── Client search / multi-select widget ── */
function ClientSearch({ clients, allClients, search, setSearch, selected, onChange }) {
  const toggle = id => onChange(selected.includes(id) ? selected.filter(x => x !== id) : [...selected, id]);
  const sel = allClients.filter(c => selected.includes(c.id));
  return (
    <div style={{ gridColumn:"1/-1", background:"#f8fafc", borderRadius:16, padding:16, border:"1.5px solid #e8edf3" }}>
      <span className="lbl">Find client(s) *</span>
      <div style={{ position:"relative", marginBottom:10 }}>
        <span style={{ position:"absolute", left:12, top:11, color:"#9ca3af" }}>🔍</span>
        <input value={search} onChange={e => setSearch(e.target.value)} className="inp" style={{ paddingLeft:36 }} placeholder="Search name, phone, email, country…"/>
      </div>
      {sel.length > 0 && (
        <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:10 }}>
          {sel.map(c => (
            <button key={c.id} onClick={() => toggle(c.id)} className="btn-o" style={{ padding:"5px 12px", fontSize:12 }}>
              {c.firstName} {c.lastName} ×
            </button>
          ))}
        </div>
      )}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))", gap:8, maxHeight:200, overflowY:"auto" }}>
        {clients.map(c => (
          <button key={c.id} onClick={() => toggle(c.id)} style={{ textAlign:"left", padding:10, borderRadius:12, border:"1.5px solid", borderColor: selected.includes(c.id) ? "var(--ocean)" : "#e2e8f0", background: selected.includes(c.id) ? "var(--ol)" : "white", cursor:"pointer" }}>
            <div style={{ fontWeight:600, fontSize:13 }}>{c.firstName} {c.lastName}</div>
            <div style={{ fontSize:11, color:"var(--muted)", marginTop:2 }}>{c.phone} · {c.country}</div>
            {!c.waiverSigned && <div style={{ fontSize:10, color:"var(--warn)", fontWeight:700, marginTop:2 }}>⚠ Waiver missing</div>}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ── Mini calendar month ── */
function CalMonth({ monthDate, pd, setPd, unavOn, bksOn }) {
  const yr = monthDate.getFullYear(), mo = monthDate.getMonth();
  const first = new Date(yr, mo, 1), dim = new Date(yr, mo + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < first.getDay(); i++) cells.push(null);
  for (let d = 1; d <= dim; d++) cells.push(new Date(yr, mo, d));

  return (
    <div style={{ background:"white", borderRadius:16, border:"1.5px solid #e8edf3", padding:14 }}>
      <div style={{ textAlign:"center", fontFamily:"Syne,sans-serif", fontWeight:700, fontSize:13, marginBottom:8 }}>{mName(monthDate)}</div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:1, marginBottom:4 }}>
        {["S","M","T","W","T","F","S"].map((d,i) => <div key={i} style={{ textAlign:"center", fontSize:10, fontWeight:700, color:"var(--muted)" }}>{d}</div>)}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:1 }}>
        {cells.map((date, i) => {
          if (!date) return <div key={`e${i}`}/>;
          const ymd = d2y(date), un = unavOn(ymd), bk = bksOn(ymd), sel = pd === ymd;
          return (
            <button key={ymd} onClick={() => setPd(ymd)} style={{ position:"relative", height:28, borderRadius:6, border:"1.5px solid", borderColor: sel ? "var(--ocean)" : "transparent", background: sel ? "var(--ocean)" : "transparent", color: sel ? "white" : "var(--ink)", fontSize:11, cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
              {date.getDate()}
              <div style={{ position:"absolute", bottom:1, display:"flex", gap:1 }}>
                {un.length > 0 && <span style={{ width:3, height:3, borderRadius:2, background:"var(--danger)", display:"block" }}/>}
                {bk.length > 0 && <span style={{ width:3, height:3, borderRadius:2, background:"var(--warn)",   display:"block" }}/>}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ── Add lesson structure row (used in Admin) ── */
function AddStructRow({ onAdd }) {
  const { useState } = React;
  const [s, setS] = React.useState({ name:"", pricingType:"Fixed", days:1, hoursPerDay:3, unitPrice:0 });
  return (
    <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 60px 60px 100px auto", gap:10 }}>
      <Inp label="Name"      value={s.name}        onChange={v => setS({...s, name:v})}/>
      <Sel label="Type"      value={s.pricingType} onChange={v => setS({...s, pricingType:v})} options={["Fixed","Hourly","Custom"]}/>
      <Inp label="Days"      type="number" value={s.days}        onChange={v => setS({...s, days:Number(v||0)})}/>
      <Inp label="Hrs/Day"   type="number" value={s.hoursPerDay} onChange={v => setS({...s, hoursPerDay:Number(v||0)})}/>
      <Inp label="Price (R)" type="number" value={s.unitPrice}   onChange={v => setS({...s, unitPrice:Number(v||0)})}/>
      <button className="btn-o" style={{ marginTop:20 }} onClick={() => {
        if (!s.name.trim()) { alert("Name required."); return; }
        onAdd(s);
        setS({ name:"", pricingType:"Fixed", days:1, hoursPerDay:3, unitPrice:0 });
      }}>Add</button>
    </div>
  );
}
