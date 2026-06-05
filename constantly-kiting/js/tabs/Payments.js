/* ════════════════════════════════════════════════
   tabs/Payments.js
════════════════════════════════════════════════ */

function TabPayments({ bookings, vouchers, setVouchers, dash, cNames, lTotal, pTotal, bBal }) {
  const { useState } = React;
  const [vForm, setVForm] = useState({ code:"", buyerName:"", value:3400, soldDate:today() });

  function addVoucher() {
    if (!vForm.code.trim() || !vForm.buyerName.trim()) { alert("Code and buyer name required."); return; }
    setVouchers([...vouchers, { id:uid(), ...vForm, value:Number(vForm.value||0), redeemed:false, redeemedBookingRef:"" }]);
    setVForm({ code:"", buyerName:"", value:3400, soldDate:today() });
  }

  const vcOutstanding = vouchers.filter(v => !v.redeemed).reduce((s, v) => s + Number(v.value||0), 0);
  const vcRedeemed    = vouchers.filter(v =>  v.redeemed).reduce((s, v) => s + Number(v.value||0), 0);

  return (
    <div className="fi sec">
      <div className="g4">
        <Mini label="Total outstanding"    value={R(dash.out)}         danger={dash.out > 0}/>
        <Mini label="Staff owed"           value={R(dash.staffOwed)}/>
        <Mini label="Vouchers outstanding" value={R(vcOutstanding)}/>
        <Mini label="Vouchers redeemed"    value={R(vcRedeemed)}       accent/>
      </div>

      <div className="card">
        <ST c="Client Payment Status"/>
        <div style={{ overflowX:"auto" }}>
          <table>
            <thead className="tbl-hdr">
              <tr><th>Client</th><th>Reference</th><th>Lesson</th><th>Date</th><th>Status</th><th>Total</th><th>Paid</th><th>Balance</th></tr>
            </thead>
            <tbody>
              {bookings.map(b => {
                const bl = bBal(b);
                return (
                  <tr key={b.id}>
                    <td style={{ fontWeight:600 }}>{cNames(b)}</td>
                    <td style={{ fontSize:12 }}>{b.reference}</td>
                    <td style={{ fontSize:12 }}>{b.lessonType}</td>
                    <td style={{ fontSize:12 }}>{b.firstLessonDate}</td>
                    <td><SBadge s={b.status}/></td>
                    <td style={{ fontWeight:600 }}>{R(lTotal(b))}</td>
                    <td style={{ color:"var(--wind)", fontWeight:600 }}>{R(pTotal(b))}</td>
                    <td style={{ fontWeight:800, color: bl > 0 ? "var(--danger)" : "var(--wind)" }}>{bl > 0 ? R(bl) : "✓"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <ST c="Gift Vouchers"/>
        <div className="g2" style={{ marginBottom:14 }}>
          <Inp label="Voucher code" value={vForm.code}      onChange={v => setVForm({...vForm, code:v})}/>
          <Inp label="Buyer name"   value={vForm.buyerName} onChange={v => setVForm({...vForm, buyerName:v})}/>
          <Inp label="Value (R)"    type="number" value={vForm.value}    onChange={v => setVForm({...vForm, value:v})}/>
          <Inp label="Sale date"    type="date"   value={vForm.soldDate} onChange={v => setVForm({...vForm, soldDate:v})}/>
        </div>
        <button className="btn-o" onClick={addVoucher}>Add voucher</button>
        <div style={{ marginTop:14, display:"flex", flexDirection:"column", gap:8 }}>
          {vouchers.map(v => (
            <div key={v.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"11px 13px", background:"#f8fafc", borderRadius:12, border:"1.5px solid #e8edf3" }}>
              <div>
                <div style={{ fontWeight:700, fontSize:13 }}>{v.code} — {v.buyerName}</div>
                <div style={{ fontSize:11, color:"var(--muted)", marginTop:2 }}>{v.soldDate} · {R(v.value)}</div>
              </div>
              {v.redeemed
                ? <span style={{ background:"#dcfce7", color:"#166534", borderRadius:8, padding:"3px 10px", fontSize:11, fontWeight:700 }}>✓ Redeemed</span>
                : <span style={{ background:"#fef9c3", color:"#854d0e", borderRadius:8, padding:"3px 10px", fontSize:11, fontWeight:700 }}>Unused</span>
              }
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
