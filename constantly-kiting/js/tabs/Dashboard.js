/* ════════════════════════════════════════════════
   tabs/Dashboard.js
════════════════════════════════════════════════ */

function TabDashboard({ bookings, clients, instructors, avail, pd, setPd, off, setOff, dash, conflicts, instStats, cNames, bBal, unavOn, bksOn, ctryBk, crseBk, srcBk, getA }) {
  return (
    <div className="fi sec">
      {/* Conflict warnings */}
      {conflicts.length > 0 && (
        <div className="alert-r">
          ⚠️
          <div>
            <strong>Booking conflicts detected:</strong>
            {conflicts.map(c => (
              <div key={c.booking.id}> {c.booking.reference} and {c.clash.reference} — {c.booking.instructor} double-booked on {c.booking.firstLessonDate} {c.booking.slot}</div>
            ))}
          </div>
        </div>
      )}

      {/* Top stats */}
      <div className="g4">
        {[
          ["Clients",          "var(--ocean)",  dash.clients,      `${bookings.filter(b => b.status === "Completed").length} completed`],
          ["Bookings",         "var(--warn)",   dash.bookings,     `${bookings.filter(b => b.status === "Deposit paid").length} deposit paid`],
          ["Hours Taught",     "var(--wind)",   dash.hours,        "on water"],
          ["Client Balance Due","var(--danger)", R(dash.out),      `Staff owed: ${R(dash.staffOwed)}`],
        ].map(([lbl, col, val, sub]) => (
          <div key={lbl} className="card" style={{ borderLeft:`4px solid ${col}`, padding:"16px 18px" }}>
            <div style={{ fontSize:10, fontWeight:700, color:"var(--muted)", textTransform:"uppercase", letterSpacing:".04em" }}>{lbl}</div>
            <div style={{ fontSize:30, fontWeight:800, fontFamily:"Syne,sans-serif", color:col, margin:"4px 0" }}>{val}</div>
            <div style={{ fontSize:11, color:"var(--muted)" }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Today + Outstanding */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
        <div className="card">
          <ST c={`Today — ${pd}`}/>
          {SLOTS.map(slot => {
            const sb = bookings.filter(b => b.firstLessonDate === pd && b.slot === slot);
            return (
              <div key={slot} style={{ marginBottom:12 }}>
                <div style={{ fontSize:10, fontWeight:700, color:"var(--muted)", textTransform:"uppercase", marginBottom:6 }}>{slot}</div>
                {sb.length === 0
                  ? <div style={{ fontSize:12, color:"#d1d5db", fontStyle:"italic" }}>No lessons</div>
                  : sb.map(b => (
                    <div key={b.id} style={{ background:"var(--ol)", borderRadius:12, padding:"9px 13px", marginBottom:6, border:"1px solid #bae6fd" }}>
                      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                        <div>
                          <div style={{ fontWeight:600, fontSize:13 }}>{cNames(b)}</div>
                          <div style={{ fontSize:11, color:"var(--muted)", marginTop:2 }}>{b.lessonType} · <span className="chip">{b.instructor}</span></div>
                        </div>
                        <SBadge s={b.status}/>
                      </div>
                    </div>
                  ))
                }
              </div>
            );
          })}
        </div>

        <div className="card">
          <ST c="Outstanding Balances"/>
          {bookings.filter(b => bBal(b) > 0).length === 0
            ? <div style={{ color:"var(--wind)", fontSize:13, fontWeight:600 }}>✓ All balances cleared</div>
            : bookings.filter(b => bBal(b) > 0).map(b => (
              <div key={b.id} style={{ background:"#fff7ed", borderRadius:12, padding:"11px 13px", marginBottom:8, border:"1px solid #fed7aa", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div>
                  <div style={{ fontWeight:600, fontSize:13 }}>{cNames(b)}</div>
                  <div style={{ fontSize:11, color:"var(--muted)", marginTop:1 }}>{b.reference} · {b.lessonType}</div>
                </div>
                <div style={{ fontWeight:800, color:"var(--danger)", fontFamily:"Syne,sans-serif", fontSize:15 }}>{R(bBal(b))}</div>
              </div>
            ))
          }
        </div>
      </div>

      {/* Instructor overview */}
      <div className="card">
        <ST c="Instructor Overview"/>
        <div className="g3">
          {instructors.map(inst => {
            const st = instStats(inst);
            const todA = getA(inst.name, pd);
            const ac = todA === "Available" ? "#22c55e" : todA === "Day off" ? "#94a3b8" : "var(--danger)";
            return (
              <div key={inst.id} style={{ background:"#f8fafc", borderRadius:16, padding:14, border:"1.5px solid #e8edf3" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
                  <div>
                    <div style={{ fontFamily:"Syne,sans-serif", fontWeight:800, fontSize:17 }}>{inst.name}</div>
                    <div style={{ fontSize:11, color:"var(--muted)" }}>{inst.qualification}</div>
                  </div>
                  <div style={{ background:ac+"22", color:ac, borderRadius:8, padding:"2px 9px", fontSize:11, fontWeight:700 }}>{todA}</div>
                </div>
                <div className="g3" style={{ gap:8, marginBottom:8 }}>
                  {[["Bookings", st.bks.length], ["Hrs", st.bks.reduce((s,b) => s+Number(b.completedHours||0),0)], ["Net Owed", R(Math.max(0,st.netOwed))]].map(([lbl,val]) => (
                    <div key={lbl} style={{ background:"white", borderRadius:10, padding:"7px 10px", border:"1px solid #e2e8f0" }}>
                      <div style={{ fontSize:9, color:"var(--muted)", fontWeight:700, textTransform:"uppercase" }}>{lbl}</div>
                      <div style={{ fontSize:lbl==="Net Owed"?13:18, fontWeight:800, fontFamily:"Syne,sans-serif", color: lbl==="Net Owed" && st.netOwed>0 ? "var(--danger)" : "var(--ocean)" }}>{val}</div>
                    </div>
                  ))}
                </div>
                {st.netOwed > 0 && <div style={{ background:"#fff7ed", borderRadius:10, padding:"7px 11px", fontSize:12, fontWeight:600, color:"#9a3412", border:"1px solid #fed7aa" }}>💰 Net owed after advances: {R(st.netOwed)}</div>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Calendar */}
      <div className="card">
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12, flexWrap:"wrap", gap:8 }}>
          <ST c="Operations Calendar"/>
          <div style={{ display:"flex", gap:8 }}>
            <span style={{ fontSize:11, color:"var(--muted)" }}>🔴 Unavail &nbsp;🟡 Booking</span>
            <button className="btn-g" style={{ padding:"5px 12px" }} onClick={() => setOff(off - 1)}>←</button>
            <button className="btn-g" style={{ padding:"5px 12px" }} onClick={() => setOff(off + 1)}>→</button>
          </div>
        </div>
        <div className="g3">
          {get3M(pd, off).map(m => <CalMonth key={m.toISOString()} monthDate={m} pd={pd} setPd={setPd} unavOn={unavOn} bksOn={bksOn}/>)}
        </div>
      </div>

      {/* Breakdowns */}
      <div className="g3">
        {[["Clients by Country", ctryBk], ["Popular Courses", crseBk], ["Booking Source", srcBk]].map(([t, rows]) => (
          <div key={t} className="card">
            <ST c={t}/>
            {rows.map(rw => (
              <div key={rw.label} style={{ marginBottom:8 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:3 }}>
                  <span>{rw.label}</span>
                  <span style={{ color:"var(--muted)" }}>{rw.count} · {rw.percent}%</span>
                </div>
                <PB v={rw.count} max={Math.max(...rows.map(x => x.count))}/>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
