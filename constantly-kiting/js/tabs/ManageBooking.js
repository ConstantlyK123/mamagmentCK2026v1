/* ════════════════════════════════════════════════
   tabs/ManageBooking.js
════════════════════════════════════════════════ */

function ManagePanel({ b, cname, lt, pt, structs, addLI, remLI, addPay, updB, delB, printInv }) {
  const { useState, useEffect } = React;
  const [ni, setNi] = useState({ description:"Extra hour", quantity:1, unitPrice:900 });
  const [np, setNp] = useState({ amount:0, method:"EFT", notes:"Balance payment" });
  const bl = lt - pt;

  /* auto-fill unit price when item description changes */
  useEffect(() => {
    const s = structs.find(x => x.name === ni.description);
    if (s) setNi(prev => ({ ...prev, unitPrice: s.unitPrice }));
  }, [ni.description, structs]);

  const allItems = [
    ...structs.filter(s => s.active).map(s => s.name),
    "Discount",
    "Custom charge",
  ];

  return (
    <div className="card fi">
      <ST c={`Manage — ${b.reference}`}/>

      {/* Summary banner */}
      <div style={{ background:"var(--ol)", borderRadius:14, padding:14, marginBottom:18, border:"1px solid #bae6fd", display:"flex", gap:16, flexWrap:"wrap", justifyContent:"space-between", alignItems:"center" }}>
        <div>
          <div style={{ fontWeight:700, fontFamily:"Syne,sans-serif", fontSize:15 }}>{cname}</div>
          <div style={{ fontSize:12, color:"var(--muted)", marginTop:2 }}>{b.lessonType} · {b.firstLessonDate} · <span className="chip">{b.instructor}</span></div>
        </div>
        <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
          {[["Total", R(lt), "var(--ink)"], ["Paid", R(pt), "var(--wind)"], ["Balance", R(bl), bl > 0 ? "var(--danger)" : "var(--wind)"]].map(([lbl, val, col]) => (
            <div key={lbl} style={{ textAlign:"center" }}>
              <div style={{ fontSize:10, color:"var(--muted)", fontWeight:700, textTransform:"uppercase" }}>{lbl}</div>
              <div style={{ fontWeight:800, fontFamily:"Syne,sans-serif", color:col, fontSize:16 }}>{val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick edits */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr 1fr", gap:12, marginBottom:18 }}>
        <Sel label="Status"  value={b.status}              onChange={v => updB(b.id,"status",v)}        options={["Confirmed","Deposit paid","Completed","Cancelled","Rescheduled","No-show"]}/>
        <Sel label="Slot"    value={b.slot}                onChange={v => updB(b.id,"slot",v)}          options={["Morning","Afternoon","Extra"]}/>
        <Inp label="Lesson date" type="date" value={b.firstLessonDate} onChange={v => updB(b.id,"firstLessonDate",v)}/>
        <Sel label="Source"  value={b.bookingSource||"Website"} onChange={v => updB(b.id,"bookingSource",v)} options={["Website","Walk-in","WhatsApp","Email","Referral","Returning Client","Other"]}/>
      </div>

      {/* Line items */}
      <div style={{ marginBottom:18 }}>
        <div style={{ fontWeight:700, fontFamily:"Syne,sans-serif", marginBottom:10 }}>Line Items</div>
        {(b.lineItems || []).map(i => (
          <div key={i.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"9px 13px", background:"#f8fafc", borderRadius:12, marginBottom:7, border:"1.5px solid #e8edf3" }}>
            <div>
              <div style={{ fontWeight:600, fontSize:13 }}>{i.description}</div>
              <div style={{ fontSize:11, color:"var(--muted)" }}>{i.quantity} × {R(i.unitPrice)}</div>
            </div>
            <div style={{ display:"flex", gap:10, alignItems:"center" }}>
              <strong style={{ fontFamily:"Syne,sans-serif" }}>{R(Number(i.quantity) * Number(i.unitPrice))}</strong>
              <button className="btn-r" onClick={() => remLI(b.id, i.id)}>Remove</button>
            </div>
          </div>
        ))}
        <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr auto", gap:10, marginTop:8 }}>
          <Sel label="Add item"      value={ni.description} onChange={v => setNi({...ni, description:v})}                options={allItems}/>
          <Inp label="Qty"           type="number" value={ni.quantity}  onChange={v => setNi({...ni, quantity:Number(v||1)})}/>
          <Inp label="Unit price (R)" type="number" value={ni.unitPrice} onChange={v => setNi({...ni, unitPrice:Number(v||0)})}/>
          <button className="btn-o" style={{ marginTop:20 }} onClick={() => addLI(b.id, ni.description, ni.quantity, ni.unitPrice)}>Add</button>
        </div>
      </div>

      {/* Payments */}
      <div style={{ marginBottom:18 }}>
        <div style={{ fontWeight:700, fontFamily:"Syne,sans-serif", marginBottom:10 }}>Payments</div>
        {(b.payments || []).map(p => (
          <div key={p.id} style={{ padding:"9px 13px", background:"#f0fdf4", borderRadius:12, marginBottom:7, border:"1px solid #bbf7d0", fontSize:13 }}>
            <span style={{ fontWeight:700 }}>{p.date} — {R(p.amount)}</span> · <span style={{ color:"var(--muted)" }}>{p.method}{p.notes ? ` · ${p.notes}` : ""}</span>
          </div>
        ))}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 2fr auto", gap:10, marginTop:8 }}>
          <Inp label="Amount (R)" type="number" value={np.amount}  onChange={v => setNp({...np, amount:v})}/>
          <Sel label="Method"     value={np.method}  onChange={v => setNp({...np, method:v})}  options={["EFT","Card","Cash","Voucher","Other"]}/>
          <Inp label="Notes"      value={np.notes}   onChange={v => setNp({...np, notes:v})}/>
          <button className="btn-o" style={{ marginTop:20 }} onClick={() => addPay(b.id, np)}>Add</button>
        </div>
      </div>

      <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
        <button className="btn-o" onClick={() => printInv(b)}>🖨️ Print Invoice</button>
        <button className="btn-r" style={{ padding:"10px 18px", fontSize:14 }} onClick={() => delB(b.id)}>🗑 Delete Booking</button>
      </div>
    </div>
  );
}

function TabManageBooking({ bookings, selBid, setSelBid, cNames, bBal, lTotal, pTotal, structs, addLI, remLI, addPay, updB, delB, printInv }) {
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
        <ManagePanel b={curB} cname={cNames(curB)} lt={lTotal(curB)} pt={pTotal(curB)} structs={structs} addLI={addLI} remLI={remLI} addPay={addPay} updB={updB} delB={delB} printInv={printInv}/>
      )}
    </div>
  );
}
