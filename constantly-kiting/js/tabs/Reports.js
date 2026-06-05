/* ════════════════════════════════════════════════
   tabs/Reports.js
════════════════════════════════════════════════ */

function TabReports({ repOk, setRepOk, rp, setRp, dash, bookings, vouchers, expenses, instructors, instStats, cNames, lTotal, pTotal, bBal, bTurn, monthlyT, vatTotal, ctryBk, crseBk, srcBk }) {
  const { useState } = React;
  const [range, setRange] = useState({ from:"2026-01-01", to:"2026-12-31" });

  if (!repOk) {
    return (
      <div className="card fi" style={{ maxWidth:420 }}>
        <ST c="Reports — Password Required"/>
        <Inp label="Password" type="password" value={rp} onChange={setRp}/>
        <button className="btn-o" style={{ marginTop:12 }} onClick={() => rp === PWD ? setRepOk(true) : alert("Incorrect password.")}>Unlock</button>
      </div>
    );
  }

  return (
    <div className="fi sec">
      {/* Key numbers */}
      <div className="g4" style={{ marginBottom:4 }}>
        <Mini label="Total Turnover"  value={R(dash.tt)}       accent/>
        <Mini label="Total Expenses"  value={R(dash.totalExp)} danger={dash.totalExp > 0}/>
        <Mini label="Other Income"    value={R(dash.totalInc)}/>
        <Mini label="Net Profit"      value={R(dash.profit)}   accent={dash.profit > 0} danger={dash.profit < 0}/>
      </div>
      <div className="g4">
        <Mini label="Booking Revenue" value={R(bookings.reduce((s,b) => s + bTurn(b), 0))}/>
        <Mini label="Voucher Sales"   value={R(vouchers.reduce((s,v) => s + Number(v.value||0), 0))}/>
        <Mini label="Staff Owed"      value={R(dash.staffOwed)} danger={dash.staffOwed > 0}/>
        <Mini label="VAT Claimable"   value={R(vatTotal)}/>
      </div>

      {/* Export controls */}
      <div style={{ display:"flex", gap:12, flexWrap:"wrap", alignItems:"flex-end" }}>
        <div style={{ maxWidth:160 }}><Inp label="From" type="date" value={range.from} onChange={v => setRange({...range, from:v})}/></div>
        <div style={{ maxWidth:160 }}><Inp label="To"   type="date" value={range.to}   onChange={v => setRange({...range, to:v})}/></div>
        <button className="btn-g" onClick={() => {
          const filtered = bookings.filter(b => b.firstLessonDate >= range.from && b.firstLessonDate <= range.to);
          csvDl("bookings-report", ["Ref","Date","Client","Lesson","Instructor","Status","Total","Paid","Balance","Source"],
            filtered.map(b => [b.reference, b.firstLessonDate, cNames(b), b.lessonType, b.instructor, b.status, lTotal(b), pTotal(b), bBal(b), b.bookingSource||""]));
        }}>⬇ Export Bookings CSV</button>
        <button className="btn-g" onClick={() => {
          const filtered = expenses.filter(e => e.date >= range.from && e.date <= range.to);
          csvDl("expenses-report", ["Date","Type","Category","Description","Amount","VAT","Paid By","Reference"],
            filtered.map(e => [e.date, e.type, e.category, e.description, e.amount, e.vatIncluded?"Yes":"No", e.paidBy||"", e.reference||""]));
        }}>⬇ Export Expenses CSV</button>
      </div>

      {/* P&L + Instructor tables */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
        <div className="card">
          <ST c="Monthly P&L"/>
          <div style={{ overflowX:"auto" }}>
            <table>
              <thead className="tbl-hdr"><tr><th>Month</th><th>Revenue</th><th>Expenses</th><th>Profit</th></tr></thead>
              <tbody>
                {monthlyT.map(rw => (
                  <tr key={rw.month}>
                    <td style={{ fontWeight:600 }}>{rw.month}</td>
                    <td style={{ color:"var(--wind)", fontWeight:600 }}>{R(rw.income)}</td>
                    <td style={{ color:"var(--danger)" }}>{R(rw.exp)}</td>
                    <td style={{ fontWeight:800, color: rw.profit >= 0 ? "var(--wind)" : "var(--danger)" }}>{R(rw.profit)}</td>
                  </tr>
                ))}
                <tr style={{ background:"#f8fafc", fontWeight:700 }}>
                  <td>TOTAL</td>
                  <td style={{ color:"var(--wind)", fontWeight:800 }}>{R(monthlyT.reduce((s,r) => s+r.income, 0))}</td>
                  <td style={{ color:"var(--danger)", fontWeight:800 }}>{R(monthlyT.reduce((s,r) => s+r.exp, 0))}</td>
                  <td style={{ fontWeight:800, color: monthlyT.reduce((s,r) => s+r.profit,0) >= 0 ? "var(--wind)" : "var(--danger)" }}>{R(monthlyT.reduce((s,r) => s+r.profit, 0))}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <ST c="Instructor Revenue"/>
          <div style={{ overflowX:"auto" }}>
            <table>
              <thead className="tbl-hdr"><tr><th>Instructor</th><th>Bookings</th><th>Hrs</th><th>Revenue</th><th>Earned</th><th>Net Owed</th></tr></thead>
              <tbody>
                {instructors.map(inst => {
                  const st = instStats(inst);
                  return (
                    <tr key={inst.id}>
                      <td style={{ fontWeight:700 }}>{inst.name}</td>
                      <td>{st.bks.length}</td>
                      <td>{st.bks.reduce((s,b) => s+Number(b.completedHours||0), 0)}</td>
                      <td style={{ color:"var(--ocean)", fontWeight:600 }}>{R(st.bks.reduce((s,b) => s+bTurn(b),0))}</td>
                      <td>{R(st.earned)}</td>
                      <td style={{ fontWeight:800, color: st.netOwed > 0 ? "var(--danger)" : "var(--wind)" }}>{R(Math.max(0, st.netOwed))}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Expenses ledger */}
      <div className="card">
        <ST c="Expenses Ledger"/>
        <div style={{ overflowX:"auto" }}>
          <table>
            <thead className="tbl-hdr"><tr><th>Date</th><th>Type</th><th>Category</th><th>Description</th><th>Amount</th><th>VAT</th><th>Paid By</th><th>Ref</th></tr></thead>
            <tbody>
              {expenses.length === 0 && <tr><td colSpan={8} style={{ textAlign:"center", color:"var(--muted)", fontStyle:"italic" }}>No expenses recorded.</td></tr>}
              {expenses.map(e => (
                <tr key={e.id}>
                  <td style={{ fontSize:12 }}>{e.date}</td>
                  <td><ExpTypeBadge t={e.type}/></td>
                  <td style={{ fontSize:12 }}>{e.category}</td>
                  <td style={{ fontWeight:500 }}>{e.description}</td>
                  <td style={{ fontWeight:700, color: e.type==="Expense" ? "var(--danger)" : "var(--wind)" }}>{R(e.amount)}</td>
                  <td style={{ fontSize:12 }}>{e.vatIncluded ? R(e.amount/115*15) : "—"}</td>
                  <td style={{ fontSize:12 }}>{e.paidBy || "—"}</td>
                  <td style={{ fontSize:12 }}>{e.reference || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Breakdown charts */}
      <div className="g3">
        {[["Clients by Country", ctryBk], ["Popular Courses", crseBk], ["Booking Source", srcBk]].map(([t, rows]) => (
          <div key={t} className="card">
            <ST c={t}/>
            {rows.map(rw => (
              <div key={rw.label} style={{ marginBottom:8 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:3 }}>
                  <span>{rw.label}</span><span style={{ color:"var(--muted)" }}>{rw.count} · {rw.percent}%</span>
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
