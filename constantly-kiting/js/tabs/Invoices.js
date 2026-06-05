/* ════════════════════════════════════════════════
   tabs/Invoices.js
════════════════════════════════════════════════ */

function TabInvoices({ bookings, selBid, setSelBid, cNames, lTotal, pTotal, bBal, printInv }) {
  const curB = bookings.find(b => b.id === selBid) || bookings[0];
  return (
    <div className="fi" style={{ display:"grid", gridTemplateColumns:"260px 1fr", gap:20, alignItems:"start" }}>
      <div className="card" style={{ padding:14 }}>
        <ST c="Select Booking"/>
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {bookings.map(b => (
            <button key={b.id} onClick={() => setSelBid(b.id)} className={`brow ${selBid === b.id ? "on" : ""}`}>
              <div style={{ fontWeight:700, fontSize:13 }}>{b.reference}</div>
              <div style={{ fontSize:11, color:"var(--muted)", marginTop:2 }}>{cNames(b)}</div>
              <div style={{ marginTop:6, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <SBadge s={b.status}/>
                {bBal(b) > 0 && <span style={{ fontSize:11, color:"var(--danger)", fontWeight:700 }}>{R(bBal(b))}</span>}
              </div>
            </button>
          ))}
        </div>
      </div>

      {curB && (
        <div className="card">
          <ST c={`Invoice — ${curB.reference}`}/>
          <div style={{ background:"white", borderRadius:16, border:"1.5px solid #e8edf3", padding:28 }}>
            {/* Header */}
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", borderBottom:"3px solid var(--ocean)", paddingBottom:18, marginBottom:18 }}>
              <div>
                <div style={{ fontFamily:"Syne,sans-serif", fontSize:24, fontWeight:900, color:"var(--ocean)" }}>🪁 Constantly Kiting</div>
                <div style={{ fontSize:12, color:"var(--muted)", marginTop:4 }}>Professional Kitesurfing Instruction</div>
                <div style={{ fontSize:11, color:"var(--muted)", marginTop:5 }}>1 St Croix Close · 7357 Langebaan · South Africa<br/>+27(0)73 071 3878 · info@constantlykiting.com</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:11, fontWeight:700, color:"var(--ocean)", textTransform:"uppercase", letterSpacing:".08em" }}>Invoice</div>
                <div style={{ fontFamily:"Syne,sans-serif", fontSize:22, fontWeight:900 }}>{curB.reference}</div>
                <div style={{ fontSize:11, color:"var(--muted)", marginTop:3 }}>{today()}</div>
              </div>
            </div>

            {/* Meta */}
            <div className="g2" style={{ fontSize:13, marginBottom:16 }}>
              <div><strong>Client:</strong> {cNames(curB)}</div>
              <div><strong>Date:</strong> {curB.firstLessonDate}</div>
              <div><strong>Instructor:</strong> {curB.instructor}</div>
              <div><strong>Location:</strong> {curB.location}</div>
            </div>

            {/* Line items table */}
            <table style={{ marginBottom:16 }}>
              <thead style={{ background:"#f0f9ff" }}>
                <tr>
                  {["Description","Qty","Unit","Total"].map(h => (
                    <th key={h} style={{ padding:"9px 12px", textAlign: h==="Description" ? "left" : "right", borderBottom:"2px solid var(--ocean)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(curB.lineItems || []).map(i => (
                  <tr key={i.id}>
                    <td>{i.description}</td>
                    <td style={{ textAlign:"right" }}>{i.quantity}</td>
                    <td style={{ textAlign:"right" }}>{R(i.unitPrice)}</td>
                    <td style={{ textAlign:"right", fontWeight:700 }}>{R(Number(i.quantity) * Number(i.unitPrice))}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totals */}
            <div style={{ marginLeft:"auto", width:250 }}>
              <SumLine label="Total" value={R(lTotal(curB))}/>
              <SumLine label="Paid"  value={R(pTotal(curB))}/>
              <div style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", fontSize:17, fontWeight:800, fontFamily:"Syne,sans-serif", color: bBal(curB) > 0 ? "var(--danger)" : "var(--wind)" }}>
                <span>Balance Due</span><span>{R(bBal(curB))}</span>
              </div>
            </div>
          </div>
          <button className="btn-o" style={{ marginTop:14 }} onClick={() => printInv(curB)}>🖨️ Print / Save Invoice</button>
        </div>
      )}
    </div>
  );
}
