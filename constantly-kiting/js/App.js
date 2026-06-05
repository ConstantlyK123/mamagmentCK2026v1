/* ════════════════════════════════════════════════
   App.js — Root component, state, mutations
════════════════════════════════════════════════ */

function App() {
  const { useState, useMemo, useCallback } = React;

  /* ── UI state ── */
  const [tab,        setTab]        = useState("dashboard");
  const [pd,         setPd]         = useState("2026-01-12");
  const [off,        setOff]        = useState(0);
  const [selBid,     setSelBid]     = useState(1);
  const [selInstId,  setSelInstId]  = useState(1);
  const [cs,         setCs]         = useState("");
  const [walkIn,     setWalkIn]     = useState(false);
  const [adminOk,    setAdminOk]    = useState(false);
  const [repOk,      setRepOk]      = useState(false);
  const [ap,         setAp]         = useState("");
  const [rp,         setRp]         = useState("");
  const [clientTab,  setClientTab]  = useState("list");

  /* ── Persisted data ── */
  const [instructors, setInstructors] = usePersist("ck_instructors", DEF_INSTRUCTORS);
  const [structs,     setStructs]     = usePersist("ck_structs",     DEF_STRUCTS);
  const [clients,     setClients]     = usePersist("ck_clients",     DEF_CLIENTS);
  const [bookings,    setBookings]    = usePersist("ck_bookings",     DEF_BOOKINGS);
  const [avail,       setAvail]       = usePersist("ck_avail",        DEF_AVAIL);
  const [vouchers,    setVouchers]    = usePersist("ck_vouchers",     DEF_VOUCHERS);
  const [instPay,     setInstPay]     = usePersist("ck_instpay",      DEF_INSTPAY);
  const [expenses,    setExpenses]    = usePersist("ck_expenses",     DEF_EXPENSES);

  /* ── Form state ── */
  const EC = { id:null, firstName:"", lastName:"", phone:"", email:"", country:"", experience:"Complete beginner", privacyConsent:false, marketingConsent:false, marketingSource:"Website", travelReason:"Holiday", wantsNewsletter:false, gender:"Not provided", waiverSigned:false, emergencyContact:"" };
  const [cForm, setCForm] = useState(EC);
  const [bForm, setBForm] = useState({ clientIds:[], lessonType:"Private 1-day lesson", bookingType:"Private", firstLessonDate:"", slot:"Morning", startTime:"10:00", instructor:"To be confirmed", location:"Main Beach Langebaan", status:"Confirmed", bookingSource:"Website", depositPaid:0, paymentMethod:"EFT", voucherCode:"" });

  /* ── Computed helpers ── */
  const cNames  = b  => b.clientIds.map(id => clients.find(c => c.id === id)).filter(Boolean).map(c => `${c.firstName} ${c.lastName}`).join(", ");
  const lPrice  = n  => Number(structs.find(s => s.name === n)?.unitPrice || 0);
  const lTotal  = b  => (b.lineItems  || []).reduce((s,i) => s + Number(i.quantity||0) * Number(i.unitPrice||0), 0) || Number(b.totalPrice||0);
  const pTotal  = b  => (b.payments   || []).reduce((s,p) => s + Number(p.amount||0),  0) || Number(b.depositPaid||0);
  const bBal    = b  => lTotal(b) - pTotal(b);
  const bTurn   = b  => b.paymentMethod === "Voucher" ? 0 : lTotal(b);
  const getA    = (name, date) => avail.find(a => a.instructor === name && a.date === date)?.status || "Available";
  const unavOn  = d  => avail.filter(a => a.date === d && a.status !== "Available");
  const bksOn   = d  => bookings.filter(b => b.firstLessonDate === d);

  /* Booking form price */
  const bkPrice = bForm.bookingType === "Group"
    ? lPrice(bForm.lessonType) * Math.max(bForm.clientIds.length, 2)
    : lPrice(bForm.lessonType);
  const bkBal = bkPrice - Number(bForm.depositPaid || 0);

  /* Dashboard stats */
  const dash = useMemo(() => {
    const out      = bookings.reduce((s,b) => s + Math.max(0, bBal(b)), 0);
    const staffOwed = bookings.reduce((s,b) => {
      if (b.instructorPaid) return s;
      const inst = instructors.find(i => i.name === b.instructor);
      return s + Number(b.completedHours||0) * Number(inst?.hourlyRate||0);
    }, 0);
    const tt       = bookings.reduce((s,b) => s + bTurn(b), 0) + vouchers.reduce((s,v) => s + Number(v.value||0), 0);
    const totalExp = expenses.filter(e => e.type === "Expense").reduce((s,e) => s + Number(e.amount||0), 0);
    const totalInc = expenses.filter(e => e.type === "Income") .reduce((s,e) => s + Number(e.amount||0), 0);
    return { clients:clients.length, bookings:bookings.length, hours:bookings.reduce((s,b) => s+Number(b.completedHours||0),0), out, staffOwed, tt, totalExp, totalInc, profit: tt+totalInc-totalExp };
  }, [clients, bookings, instructors, vouchers, expenses]);

  /* Breakdowns */
  const pctBk = (items, fn) => {
    const c = {};
    items.forEach(i => { const v = fn(i) || "Not provided"; c[v] = (c[v]||0)+1; });
    return Object.entries(c).map(([label,count]) => ({ label, count, percent: items.length ? Math.round(count/items.length*100) : 0 })).sort((a,b) => b.count-a.count);
  };
  const ctryBk = useMemo(() => pctBk(clients,   c => c.country),       [clients]);
  const crseBk = useMemo(() => pctBk(bookings,   b => b.lessonType),    [bookings]);
  const srcBk  = useMemo(() => pctBk(bookings,   b => b.bookingSource), [bookings]);

  /* Client search results */
  const cRes = useMemo(() => {
    const q = cs.trim().toLowerCase();
    if (!q) return clients.slice(0, 6);
    return clients.filter(c => `${c.firstName} ${c.lastName} ${c.phone} ${c.email} ${c.country}`.toLowerCase().includes(q)).slice(0, 8);
  }, [clients, cs]);

  /* Monthly P&L */
  const monthlyT = useMemo(() => {
    const rows = {};
    bookings.forEach(b  => { const k = b.firstLessonDate?.slice(0,7)||"?"; rows[k]=rows[k]||{month:k,bk:0,vc:0,exp:0}; rows[k].bk += bTurn(b); });
    vouchers.forEach(v  => { const k = v.soldDate?.slice(0,7)||"?";         rows[k]=rows[k]||{month:k,bk:0,vc:0,exp:0}; rows[k].vc += Number(v.value||0); });
    expenses.forEach(e  => { if (e.type==="Expense") { const k=e.date?.slice(0,7)||"?"; rows[k]=rows[k]||{month:k,bk:0,vc:0,exp:0}; rows[k].exp += Number(e.amount||0); } });
    return Object.values(rows).map(r => ({...r, income:r.bk+r.vc, profit:r.bk+r.vc-r.exp})).sort((a,b) => a.month.localeCompare(b.month));
  }, [bookings, vouchers, expenses]);

  const vatTotal = useMemo(() =>
    expenses.filter(e => e.type==="Expense" && e.vatIncluded).reduce((s,e) => s + Number(e.amount||0)/115*15, 0),
  [expenses]);

  /* Instructor stats */
  const instStats = useCallback(inst => {
    if (!inst) return { earned:0, paid:0, advances:0, netOwed:0, bks:[] };
    const ibs     = bookings.filter(b => b.instructor === inst.name);
    const earned  = ibs.reduce((s,b) => s + Number(b.completedHours||0) * Number(inst.hourlyRate||0), 0);
    const payRecs = instPay.filter(p => p.instructorId === inst.id);
    const paid    = payRecs.filter(p => p.type==="Payment").reduce((s,p) => s+Number(p.amount||0), 0);
    const advances= payRecs.filter(p => p.type==="Advance").reduce((s,p) => s+Number(p.amount||0), 0);
    return { earned, paid, advances, netOwed: earned-paid-advances, bks: ibs };
  }, [bookings, instPay]);

  /* Booking conflicts */
  const conflicts = useMemo(() => {
    const c = [];
    bookings.forEach(b => {
      if (!b.instructor || b.instructor === "To be confirmed") return;
      const same = bookings.filter(x =>
        x.id !== b.id &&
        x.instructor === b.instructor &&
        x.firstLessonDate === b.firstLessonDate &&
        x.slot === b.slot &&
        !["Cancelled","No-show"].includes(x.status) &&
        !["Cancelled","No-show"].includes(b.status)
      );
      if (same.length > 0) c.push({ booking:b, clash:same[0] });
    });
    return c;
  }, [bookings]);

  /* ── Mutations ── */
  function saveClient() {
    if (!cForm.firstName.trim() || !cForm.lastName.trim()) { alert("First and last name required."); return; }
    if (cForm.id) {
      setClients(clients.map(c => c.id === cForm.id ? {...cForm} : c));
    } else {
      const dup = clients.find(c => c.phone && c.phone === cForm.phone);
      if (dup && !window.confirm(`A client with phone ${cForm.phone} already exists (${dup.firstName} ${dup.lastName}). Save anyway?`)) return;
      setClients([...clients, { ...cForm, id:uid() }]);
    }
    setCForm(EC); setWalkIn(false); setClientTab("list");
  }

  function deleteClient(id) {
    if (!window.confirm("Delete this client? This cannot be undone.")) return;
    setClients(clients.filter(c => c.id !== id));
  }

  function saveBooking() {
    if (!bForm.clientIds.length)                                      { alert("Select at least one client."); return; }
    if (!bForm.firstLessonDate)                                       { alert("Set a lesson date."); return; }
    if (bForm.bookingType==="Group" && bForm.clientIds.length < 2)    { alert("Group bookings require at least 2 clients."); return; }
    if (Number(bForm.depositPaid||0) > bkPrice)                       { alert("Deposit cannot exceed total price."); return; }
    const noWaiver = bForm.clientIds.map(id => clients.find(c => c.id===id)).filter(Boolean).filter(c => !c.waiverSigned);
    if (noWaiver.length > 0 && !window.confirm(`${noWaiver.map(c=>`${c.firstName} ${c.lastName}`).join(", ")} ha${noWaiver.length>1?"ve":"s"} not signed a waiver. Continue?`)) return;

    const nb = {
      id: uid(),
      lineItems:  [{ id:uid(), description:bForm.lessonType, quantity:1, unitPrice:bkPrice }],
      payments:   Number(bForm.depositPaid||0) > 0 ? [{ id:uid(), date:today(), amount:Number(bForm.depositPaid||0), method:bForm.paymentMethod, notes:"Initial payment" }] : [],
      reference:  `CK-${new Date().getFullYear()}-${String(bookings.length+1).padStart(4,"0")}`,
      clientIds:  bForm.clientIds, lessonType:bForm.lessonType, bookingType:bForm.bookingType,
      firstLessonDate:bForm.firstLessonDate, slot:bForm.slot, startTime:bForm.startTime,
      instructor: bForm.instructor, status:bForm.status, bookingSource:bForm.bookingSource||"Website",
      totalPrice: bkPrice, depositPaid:Number(bForm.depositPaid||0), location:bForm.location,
      bookedHours:structs.find(s=>s.name===bForm.lessonType)?.hoursPerDay||3,
      completedHours:0, instructorPaid:false, paymentDate:"", paymentMethod:bForm.paymentMethod, voucherCode:bForm.voucherCode,
    };
    setBookings([...bookings, nb]);
    setBForm({...bForm, clientIds:[], firstLessonDate:"", depositPaid:0, voucherCode:""});
    setCs(""); setSelBid(nb.id); setTab("manage");
  }

  const updB = (id, field, value) => setBookings(bookings.map(b => b.id===id ? {...b,[field]:value} : b));

  function delB(id) {
    if (!window.confirm("Delete this booking?")) return;
    setBookings(bookings.filter(b => b.id !== id));
  }

  function addLI(bid, desc, qty, price) {
    setBookings(bookings.map(b => {
      if (b.id !== bid) return b;
      const items = [...(b.lineItems||[]), { id:uid(), description:desc, quantity:Number(qty||1), unitPrice:Number(price||0) }];
      return { ...b, lineItems:items, totalPrice:items.reduce((s,i)=>s+Number(i.quantity||0)*Number(i.unitPrice||0),0) };
    }));
  }

  function remLI(bid, iid) {
    setBookings(bookings.map(b => {
      if (b.id !== bid) return b;
      const items = (b.lineItems||[]).filter(i => i.id !== iid);
      return { ...b, lineItems:items, totalPrice:items.reduce((s,i)=>s+Number(i.quantity||0)*Number(i.unitPrice||0),0) };
    }));
  }

  function addPay(bid, pay) {
    setBookings(bookings.map(b => {
      if (b.id !== bid) return b;
      const pays = [...(b.payments||[]), { id:uid(), date:today(), ...pay, amount:Number(pay.amount||0) }];
      return { ...b, payments:pays, depositPaid:pays.reduce((s,p)=>s+Number(p.amount||0),0) };
    }));
  }

  function setAS(name, date, status) {
    const ex = avail.find(a => a.instructor===name && a.date===date);
    setAvail(ex ? avail.map(a => a.instructor===name && a.date===date ? {...a,status} : a) : [...avail, {instructor:name,date,status}]);
  }

  /* ── Print invoice ── */
  function printInv(b) {
    const cn=cNames(b), tot=lTotal(b), pd2=pTotal(b), bl=tot-pd2;
    const rows=(b.lineItems||[]).map(i=>`<tr><td>${i.description}</td><td align="right">${i.quantity}</td><td align="right">R${Number(i.unitPrice).toLocaleString("en-ZA")}</td><td align="right">R${(Number(i.quantity)*Number(i.unitPrice)).toLocaleString("en-ZA")}</td></tr>`).join("");
    const html=`<html><head><title>Invoice ${b.reference}</title><style>body{font-family:Arial,sans-serif;padding:48px;color:#0f172a;max-width:680px;margin:0 auto}.logo{font-size:26px;font-weight:900;color:#0a7ea4}.hdr{display:flex;justify-content:space-between;align-items:flex-start;padding-bottom:20px;border-bottom:3px solid #0a7ea4;margin-bottom:24px}table{width:100%;border-collapse:collapse}thead{background:#f0f9ff}th,td{padding:10px 12px;text-align:left;font-size:13px;border-bottom:1px solid #e2e8f0}th{font-weight:700;color:#0a7ea4;font-size:11px;text-transform:uppercase}.totals{margin-top:20px;width:260px;margin-left:auto}.tr{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #f1f5f9;font-size:14px}.big{font-size:18px;font-weight:900;color:${bl<=0?"#166534":"#991b1b"}}.footer{margin-top:40px;font-size:11px;color:#94a3b8;text-align:center;border-top:1px solid #e2e8f0;padding-top:16px}</style></head><body>
<div class="hdr"><div><div class="logo">🪁 Constantly Kiting</div><div style="font-size:12px;color:#64748b;margin-top:4px">Professional Kitesurfing Instruction · Langebaan</div><div style="font-size:12px;color:#64748b;margin-top:6px">1 St Croix Close · 7357 Langebaan · South Africa<br>+27(0)73 071 3878 · info@constantlykiting.com</div></div><div style="text-align:right"><div style="font-size:11px;color:#0a7ea4;font-weight:700;text-transform:uppercase">Invoice</div><div style="font-size:24px;font-weight:900">${b.reference}</div><div style="font-size:12px;color:#64748b">${today()}</div></div></div>
<p style="font-size:14px;margin-bottom:20px"><strong>Client:</strong> ${cn}<br><strong>Lesson Date:</strong> ${b.firstLessonDate} · ${b.slot}<br><strong>Instructor:</strong> ${b.instructor}<br><strong>Location:</strong> ${b.location||"Langebaan"}</p>
<table><thead><tr><th>Description</th><th align="right">Qty</th><th align="right">Unit</th><th align="right">Total</th></tr></thead><tbody>${rows}</tbody></table>
<div class="totals"><div class="tr"><span>Subtotal</span><strong>R${tot.toLocaleString("en-ZA")}</strong></div><div class="tr"><span>Paid</span><strong style="color:#166534">R${pd2.toLocaleString("en-ZA")}</strong></div><div class="tr big"><span>Balance Due</span><span>R${bl.toLocaleString("en-ZA")}</span></div></div>
<div class="footer">Thank you for choosing Constantly Kiting · www.constantlykiting.com</div></body></html>`;
    const w=window.open("","_blank"); w.document.write(html); w.document.close(); w.print();
  }

  /* ── Tab list ── */
  const TABS = [
    ["dashboard", "🏄 Dashboard"],
    ["clients",   "👤 Clients"],
    ["booking",   "＋ New Booking"],
    ["manage",    "Manage Booking"],
    ["invoices",  "Invoices"],
    ["planner",   "Planner"],
    ["payments",  "Payments"],
    ["reports",   "Reports"],
    ["admin",     "⚙ Admin"],
  ];

  /* ── Shared props bundles ── */
  const bookingShared = { cNames, lTotal, pTotal, bBal };

  return (
    <div style={{ minHeight:"100vh", paddingBottom:60 }}>

      {/* ── Header ── */}
      <div style={{ background:"var(--ocean)", padding:"18px 20px 0", boxShadow:"0 4px 20px rgba(10,126,164,.3)" }}>
        <div style={{ maxWidth:1400, margin:"0 auto" }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:10, marginBottom:16 }}>
            <div>
              <div style={{ fontFamily:"Syne,sans-serif", fontSize:24, fontWeight:800, color:"white" }}>🪁 Constantly Kiting Manager</div>
              <div style={{ color:"rgba(255,255,255,.7)", fontSize:12, marginTop:2 }}>
                Langebaan · Season 2025/2026 ·&nbsp;
                <span style={{ color: conflicts.length > 0 ? "#fde68a" : "rgba(255,255,255,.7)" }}>Auto-saved ✓</span>
                {conflicts.length > 0 && <span style={{ color:"#fde68a", fontWeight:700 }}> · ⚠ {conflicts.length} booking conflict{conflicts.length > 1 ? "s" : ""}</span>}
              </div>
            </div>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
              {[["Turnover", R(dash.tt), "white"], ["Outstanding", R(dash.out), dash.out > 0 ? "#fde68a" : "white"], ["Profit", R(dash.profit), dash.profit > 0 ? "#86efac" : "#fca5a5"]].map(([l,v,c]) => (
                <div key={l} style={{ background:"rgba(255,255,255,.12)", borderRadius:12, padding:"7px 14px", color:"white" }}>
                  <div style={{ fontSize:10, opacity:.8 }}>{l}</div>
                  <div style={{ fontSize:16, fontWeight:800, fontFamily:"Syne,sans-serif", color:c }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="scroll-nav">
            {TABS.map(([id, lbl]) => (
              <button key={id} onClick={() => setTab(id)} className={`tab ${tab===id?"on":""}`}
                style={tab===id ? {} : { color:"rgba(255,255,255,.85)", background:"rgba(255,255,255,.1)", borderColor:"rgba(255,255,255,.2)" }}>
                {lbl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Tab content ── */}
      <div style={{ maxWidth:1400, margin:"0 auto", padding:"20px 14px" }}>

        {tab==="dashboard" && <TabDashboard bookings={bookings} clients={clients} instructors={instructors} avail={avail} pd={pd} setPd={setPd} off={off} setOff={setOff} dash={dash} conflicts={conflicts} instStats={instStats} cNames={cNames} bBal={bBal} unavOn={unavOn} bksOn={bksOn} ctryBk={ctryBk} crseBk={crseBk} srcBk={srcBk} getA={getA}/>}

        {tab==="clients"   && <TabClients clients={clients} cRes={cRes} cs={cs} setCs={setCs} clientTab={clientTab} setClientTab={setClientTab} cForm={cForm} setCForm={setCForm} EC={EC} saveClient={saveClient} deleteClient={deleteClient}/>}

        {tab==="booking"   && <TabBooking cRes={cRes} clients={clients} cs={cs} setCs={setCs} bForm={bForm} setBForm={setBForm} cForm={cForm} setCForm={setCForm} EC={EC} structs={structs} instructors={instructors} avail={avail} vouchers={vouchers} walkIn={walkIn} setWalkIn={setWalkIn} saveClient={saveClient} saveBooking={saveBooking} bkPrice={bkPrice} bkBal={bkBal}/>}

        {tab==="manage"    && <TabManageBooking bookings={bookings} selBid={selBid} setSelBid={setSelBid} {...bookingShared} structs={structs} addLI={addLI} remLI={remLI} addPay={addPay} updB={updB} delB={delB} printInv={printInv}/>}

        {tab==="invoices"  && <TabInvoices bookings={bookings} selBid={selBid} setSelBid={setSelBid} {...bookingShared} printInv={printInv}/>}

        {tab==="planner"   && <TabPlanner bookings={bookings} instructors={instructors} avail={avail} pd={pd} setPd={setPd} off={off} setOff={setOff} updB={updB} getA={getA} setAS={setAS} unavOn={unavOn} bksOn={bksOn} cNames={cNames}/>}

        {tab==="payments"  && <TabPayments bookings={bookings} vouchers={vouchers} setVouchers={setVouchers} dash={dash} {...bookingShared}/>}

        {tab==="reports"   && <TabReports repOk={repOk} setRepOk={setRepOk} rp={rp} setRp={setRp} dash={dash} bookings={bookings} vouchers={vouchers} expenses={expenses} instructors={instructors} instStats={instStats} cNames={cNames} lTotal={lTotal} pTotal={pTotal} bBal={bBal} bTurn={bTurn} monthlyT={monthlyT} vatTotal={vatTotal} ctryBk={ctryBk} crseBk={crseBk} srcBk={srcBk}/>}

        {tab==="admin"     && <TabAdmin adminOk={adminOk} setAdminOk={setAdminOk} ap={ap} setAp={setAp} instructors={instructors} setInstructors={setInstructors} structs={structs} setStructs={setStructs} instPay={instPay} setInstPay={setInstPay} expenses={expenses} setExpenses={setExpenses} selInstId={selInstId} setSelInstId={setSelInstId} instStats={instStats} cNames={cNames} bTurn={bTurn}/>}

      </div>
    </div>
  );
}

/* ── Mount ── */
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode><App/></React.StrictMode>
);
