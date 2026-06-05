/* ════════════════════════════════════════════════
   tabs/Planner.js
════════════════════════════════════════════════ */

function TabPlanner({ bookings, instructors, avail, pd, setPd, off, setOff, updB, getA, setAS, unavOn, bksOn, cNames }) {
  return (
    <div className="fi sec">
      {/* Calendar */}
      <div className="card">
        <div style={{ display:"flex", gap:14, alignItems:"flex-end", flexWrap:"wrap", marginBottom:14 }}>
          <div style={{ maxWidth:200 }}><Inp label="Planner date" type="date" value={pd} onChange={setPd}/></div>
          <button className="btn-g" onClick={() => setOff(off - 1)}>← Prev</button>
          <button className="btn-g" onClick={() => setOff(off + 1)}>Next →</button>
        </div>
        <div className="g3">
          {get3M(pd, off).map(m => <CalMonth key={m.toISOString()} monthDate={m} pd={pd} setPd={setPd} unavOn={unavOn} bksOn={bksOn}/>)}
        </div>
      </div>

      {/* Availability */}
      <div className="card">
        <ST c={`Staff Availability — ${pd}`}/>
        <div className="g3">
          {instructors.map(inst => {
            const curr = getA(inst.name, pd);
            const col = curr === "Available" ? "var(--wind)" : curr === "Sick" ? "var(--danger)" : curr === "Leave" ? "#8b5cf6" : "var(--muted)";
            return (
              <div key={inst.id} style={{ background:"#f8fafc", borderRadius:14, padding:14, border:"1.5px solid #e8edf3" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
                  <div style={{ fontWeight:700, fontSize:15, fontFamily:"Syne,sans-serif" }}>{inst.name}</div>
                  <div style={{ background:col+"22", color:col, borderRadius:8, padding:"2px 9px", fontSize:11, fontWeight:700 }}>{curr}</div>
                </div>
                <Sel label="" value={curr} onChange={v => setAS(inst.name, pd, v)} options={AVAIL_OPTS}/>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lesson table */}
      <div className="card">
        <ST c={`Lessons on ${pd}`}/>
        {bookings.filter(b => b.firstLessonDate === pd).length === 0
          ? <div style={{ color:"var(--muted)", fontStyle:"italic", fontSize:13 }}>No lessons scheduled.</div>
          : (
            <div style={{ overflowX:"auto" }}>
              <table>
                <thead className="tbl-hdr">
                  <tr><th>Slot</th><th>Client</th><th>Lesson</th><th>Instructor</th><th>Booked hrs</th><th>Completed hrs</th><th>Status</th><th>Instructor paid</th></tr>
                </thead>
                <tbody>
                  {bookings.filter(b => b.firstLessonDate === pd).map(b => (
                    <tr key={b.id}>
                      <td style={{ fontWeight:600 }}>{b.slot}</td>
                      <td>{cNames(b)}</td>
                      <td>{b.lessonType}</td>
                      <td><span className="chip">{b.instructor}</span></td>
                      <td>{b.bookedHours}</td>
                      <td>
                        <input type="number" min="0" step="0.5" value={b.completedHours||0}
                          onChange={e => updB(b.id, "completedHours", Number(e.target.value))}
                          className="inp" style={{ width:75, padding:"5px 9px" }}/>
                      </td>
                      <td><SBadge s={b.status}/></td>
                      <td>{b.instructorPaid
                        ? <span style={{ color:"var(--wind)", fontWeight:700, fontSize:12 }}>✓ Paid</span>
                        : <span style={{ color:"var(--warn)", fontWeight:600, fontSize:12 }}>Pending</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        }
      </div>
    </div>
  );
}
