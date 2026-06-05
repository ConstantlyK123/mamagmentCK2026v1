/* ════════════════════════════════════════════════
   tabs/Booking.js
════════════════════════════════════════════════ */

function TabBooking({ cRes, clients, cs, setCs, bForm, setBForm, cForm, setCForm, EC, structs, instructors, avail, vouchers, walkIn, setWalkIn, saveClient, saveBooking, bkPrice, bkBal }) {
  return (
    <div className="fi" style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:20, alignItems:"start" }}>
      <div className="card">
        <ST c="Create New Booking"/>

        <button className="btn-g" style={{ marginBottom:14 }} onClick={() => setWalkIn(!walkIn)}>
          {walkIn ? "▲ Hide walk-in form" : "▼ Add new client first"}
        </button>

        {walkIn && (
          <div style={{ background:"#f8fafc", borderRadius:16, padding:14, marginBottom:16, border:"1.5px solid #e8edf3" }}>
            <div style={{ fontFamily:"Syne,sans-serif", fontWeight:700, marginBottom:10 }}>New Client</div>
            <div className="g2">
              <Inp label="First name *" value={cForm.firstName} onChange={v => setCForm({...cForm, firstName:v})}/>
              <Inp label="Last name *"  value={cForm.lastName}  onChange={v => setCForm({...cForm, lastName:v})}/>
              <Inp label="Phone"        value={cForm.phone}     onChange={v => setCForm({...cForm, phone:v})}/>
              <Inp label="Email"        value={cForm.email}     onChange={v => setCForm({...cForm, email:v})}/>
              <Inp label="Country"      value={cForm.country}   onChange={v => setCForm({...cForm, country:v})}/>
              <Sel label="Experience"   value={cForm.experience} onChange={v => setCForm({...cForm, experience:v})} options={["Complete beginner","Tried once before","Can body drag","Can water start","Riding both directions","Refresher"]}/>
              <Inp label="Emergency contact" value={cForm.emergencyContact||""} onChange={v => setCForm({...cForm, emergencyContact:v})} placeholder="Name & phone"/>
              <div style={{ display:"flex", flexDirection:"column", gap:8, paddingTop:16 }}>
                <Chk label="Privacy consent ✓" checked={cForm.privacyConsent} onChange={v => setCForm({...cForm, privacyConsent:v})}/>
                <Chk label="Waiver signed ✓"   checked={cForm.waiverSigned||false} onChange={v => setCForm({...cForm, waiverSigned:v})}/>
              </div>
            </div>
            <button className="btn-o" style={{ marginTop:12 }} onClick={saveClient}>Save client</button>
          </div>
        )}

        {bForm.bookingType === "Group" && bForm.clientIds.length < 2 && (
          <div className="alert-w">Group bookings require at least 2 clients.</div>
        )}

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
          <ClientSearch clients={cRes} allClients={clients} search={cs} setSearch={setCs} selected={bForm.clientIds} onChange={ids => setBForm({...bForm, clientIds:ids})}/>
          <Sel label="Lesson type"     value={bForm.lessonType}    onChange={v => setBForm({...bForm, lessonType:v})}    options={structs.filter(s => s.active).map(s => s.name)}/>
          <Sel label="Private / Group" value={bForm.bookingType}   onChange={v => setBForm({...bForm, bookingType:v})}   options={["Private","Group"]}/>
          <Inp label="First lesson date" type="date" value={bForm.firstLessonDate} onChange={v => setBForm({...bForm, firstLessonDate:v})}/>
          <Sel label="Slot"            value={bForm.slot}          onChange={v => setBForm({...bForm, slot:v})}          options={SLOTS}/>
          <Inp label="Start time"      type="time" value={bForm.startTime}         onChange={v => setBForm({...bForm, startTime:v})}/>
          <Sel label="Instructor"      value={bForm.instructor}    onChange={v => setBForm({...bForm, instructor:v})}    options={["To be confirmed", ...instructors.filter(i => i.active).map(i => i.name)]}/>
          <Sel label="Location"        value={bForm.location}      onChange={v => setBForm({...bForm, location:v})}      options={["Main Beach Langebaan","Shark Bay","Langebaan Lagoon","Other","To be confirmed"]}/>
          <Sel label="Status"          value={bForm.status}        onChange={v => setBForm({...bForm, status:v})}        options={["Confirmed","Deposit paid","Completed","Cancelled","Rescheduled","No-show"]}/>
          <Sel label="Booking source"  value={bForm.bookingSource} onChange={v => setBForm({...bForm, bookingSource:v})} options={["Website","Walk-in","WhatsApp","Email","Referral","Returning Client","Other"]}/>
          <Inp label="Deposit paid (R)" type="number" value={bForm.depositPaid} onChange={v => setBForm({...bForm, depositPaid:v})}/>
          <Sel label="Payment method"  value={bForm.paymentMethod} onChange={v => setBForm({...bForm, paymentMethod:v})} options={["EFT","Card","Cash","Voucher"]}/>
          {bForm.paymentMethod === "Voucher" && (
            <Sel label="Voucher code" value={bForm.voucherCode} onChange={v => setBForm({...bForm, voucherCode:v})} options={["",...vouchers.filter(v => !v.redeemed).map(v => v.code)]}/>
          )}
        </div>
        <button className="btn-o" style={{ marginTop:18, width:"100%", padding:13 }} onClick={saveBooking}>💾 Save Booking</button>
      </div>

      <div className="card">
        <ST c="Booking Summary"/>
        <SumLine label="Season"              value={getSeason(bForm.firstLessonDate)||"—"}/>
        <SumLine label="Price"               value={R(bkPrice)}/>
        <SumLine label="Deposit required (50%)" value={R(bkPrice * 0.5)}/>
        <SumLine label="Deposit entered"     value={R(Number(bForm.depositPaid||0))}/>
        <SumLine label="Balance due"         value={R(bkBal)} danger={bkBal > 0}/>
        {bForm.firstLessonDate && avail.filter(a => a.date === bForm.firstLessonDate && a.status !== "Available").length > 0 && (
          <div className="alert-w" style={{ marginTop:12 }}>
            ⚠️ Staff unavailable on {bForm.firstLessonDate}: {avail.filter(a => a.date === bForm.firstLessonDate && a.status !== "Available").map(a => `${a.instructor} (${a.status})`).join(", ")}
          </div>
        )}
      </div>
    </div>
  );
}
