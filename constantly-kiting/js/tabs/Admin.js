/* ════════════════════════════════════════════════
   tabs/Admin.js
════════════════════════════════════════════════ */

function TabAdmin({ adminOk, setAdminOk, ap, setAp, instructors, setInstructors, structs, setStructs, instPay, setInstPay, expenses, setExpenses, selInstId, setSelInstId, instStats, cNames, bTurn }) {
  const { useState } = React;
  const selInst = instructors.find(i => i.id === selInstId) || instructors[0];
  const instBks = selInst ? instStats(selInst) : { bks:[], earned:0, paid:0, advances:0, netOwed:0 };

  const IP = { date:today(), type:"Advance", amount:0, notes:"" };
  const [ipForm, setIpForm] = useState(IP);
  const EE = { date:today(), type:"Expense", category:"Equipment", description:"", amount:0, reference:"", vatIncluded:false, paidBy:"Business account" };
  const [expForm, setExpForm] = useState(EE);

  function saveInstPay() {
    if (!selInst || Number(ipForm.amount||0) <= 0) { alert("Amount required."); return; }
    setInstPay([...instPay, { ...ipForm, id:uid(), instructorId:selInst.id, amount:Number(ipForm.amount||0) }]);
    setIpForm(IP);
  }
  function delInstPay(id) {
    if (!window.confirm("Delete this pay record?")) return;
    setInstPay(instPay.filter(p => p.id !== id));
  }
  function saveExpense() {
    if (!expForm.description.trim() || Number(expForm.amount||0) <= 0) { alert("Description and amount required."); return; }
    setExpenses([...expenses, { ...expForm, id:uid(), amount:Number(expForm.amount||0) }]);
    setExpForm(EE);
  }
  function delExpense(id) {
    if (!window.confirm("Delete this entry?")) return;
    setExpenses(expenses.filter(e => e.id !== id));
  }
  function exportInstCSV() {
    if (!selInst) return;
    const payRows = instPay.filter(p => p.instructorId === selInst.id).map(p => ["Pay Record", p.date, "", p.amount, `${p.type} · ${p.notes}`]);
    const bkRows  = instBks.bks.map(b => ["Booking", b.firstLessonDate, b.reference, Number(b.completedHours||0)*Number(selInst.hourlyRate||0), `${cNames(b)} · ${b.lessonType}`]);
    csvDl(`${selInst.name}-instructor`, ["Type","Date","Ref","Amount","Detail"], [...bkRows, ...payRows]);
  }

  if (!adminOk) {
    return (
      <div className="card fi" style={{ maxWidth:420 }}>
        <ST c="Admin — Password Required"/>
        <Inp label="Password" type="password" value={ap} onChange={setAp}/>
        <button className="btn-o" style={{ marginTop:12 }} onClick={() => ap === PWD ? setAdminOk(true) : alert("Incorrect password.")}>Unlock</button>
      </div>
    );
  }

  return (
    <div className="fi sec">

      {/* ── Instructor profiles ── */}
      <div className="card">
        <ST c="Instructor Profiles & Pay"/>
        <div style={{ display:"flex", gap:10, flexWrap:"wrap", marginBottom:16 }}>
          {instructors.map(i => (
            <button key={i.id} onClick={() => setSelInstId(i.id)} className={selInstId === i.id ? "btn-o" : "btn-g"}>{i.name}</button>
          ))}
        </div>

        {selInst && (
          <div className="g2">
            {/* Edit profile */}
            <div>
              <div style={{ fontFamily:"Syne,sans-serif", fontWeight:700, marginBottom:12 }}>Edit Profile</div>
              <div className="g2">
                <Inp label="Name"            value={selInst.name}          onChange={v => setInstructors(instructors.map(i => i.id===selInst.id ? {...i,name:v} : i))}/>
                <Inp label="Hourly rate (R)" type="number" value={selInst.hourlyRate} onChange={v => setInstructors(instructors.map(i => i.id===selInst.id ? {...i,hourlyRate:Number(v||0)} : i))}/>
                <Inp label="Phone"           value={selInst.phone||""}     onChange={v => setInstructors(instructors.map(i => i.id===selInst.id ? {...i,phone:v} : i))}/>
                <Inp label="Email"           value={selInst.email||""}     onChange={v => setInstructors(instructors.map(i => i.id===selInst.id ? {...i,email:v} : i))}/>
                <Inp label="Qualification"   value={selInst.qualification||""} onChange={v => setInstructors(instructors.map(i => i.id===selInst.id ? {...i,qualification:v} : i))}/>
                <Chk label="Active" checked={selInst.active} onChange={v => setInstructors(instructors.map(i => i.id===selInst.id ? {...i,active:v} : i))}/>
              </div>
            </div>

            {/* Pay summary */}
            <div>
              <div style={{ fontFamily:"Syne,sans-serif", fontWeight:700, marginBottom:12 }}>Pay Summary — {selInst.name}</div>
              <div className="g2" style={{ gap:8, marginBottom:12 }}>
                <Mini label="Total Earned"   value={R(instBks.earned)}/>
                <Mini label="Payments Made"  value={R(instBks.paid)}/>
                <Mini label="Advances Given" value={R(instBks.advances)}/>
                <Mini label="Net Owed"       value={R(Math.max(0, instBks.netOwed))} danger={instBks.netOwed > 0} accent={instBks.netOwed <= 0}/>
              </div>

              <div style={{ fontFamily:"Syne,sans-serif", fontWeight:700, marginBottom:8, fontSize:14 }}>Record Payment / Advance</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 2fr auto", gap:10, marginBottom:12 }}>
                <Sel label="Type"       value={ipForm.type}   onChange={v => setIpForm({...ipForm, type:v})}   options={["Payment","Advance"]}/>
                <Inp label="Amount (R)" type="number" value={ipForm.amount} onChange={v => setIpForm({...ipForm, amount:v})}/>
                <Inp label="Notes"      value={ipForm.notes}  onChange={v => setIpForm({...ipForm, notes:v})}/>
                <button className="btn-o" style={{ marginTop:20 }} onClick={saveInstPay}>Add</button>
              </div>

              <div style={{ maxHeight:200, overflowY:"auto" }}>
                <table>
                  <thead className="tbl-hdr"><tr><th>Date</th><th>Type</th><th>Amount</th><th>Notes</th><th></th></tr></thead>
                  <tbody>
                    {instPay.filter(p => p.instructorId === selInst.id).length === 0 && (
                      <tr><td colSpan={5} style={{ textAlign:"center", color:"var(--muted)", fontStyle:"italic", fontSize:12 }}>No pay records.</td></tr>
                    )}
                    {instPay.filter(p => p.instructorId === selInst.id).map(p => (
                      <tr key={p.id}>
                        <td style={{ fontSize:12 }}>{p.date}</td>
                        <td><span className={`badge ${p.type==="Advance" ? "b-dep" : "b-comp"}`}>{p.type}</span></td>
                        <td style={{ fontWeight:700, color: p.type==="Advance" ? "var(--warn)" : "var(--wind)" }}>{R(p.amount)}</td>
                        <td style={{ fontSize:12 }}>{p.notes||"—"}</td>
                        <td><button className="btn-r" onClick={() => delInstPay(p.id)}>✕</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button className="btn-g" style={{ marginTop:10 }} onClick={exportInstCSV}>⬇ Export {selInst.name} CSV</button>
            </div>
          </div>
        )}

        {/* Add instructor */}
        <div style={{ marginTop:20, borderTop:"1px solid #f1f5f9", paddingTop:16 }}>
          <div style={{ fontFamily:"Syne,sans-serif", fontWeight:700, marginBottom:8 }}>Add Instructor</div>
          <AddNewInstructor onAdd={inst => setInstructors([...instructors, inst])}/>
        </div>
      </div>

      {/* ── Expenses & Income Ledger ── */}
      <div className="card">
        <ST c="Expenses & Income Ledger"/>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(6,1fr)", gap:12, marginBottom:14 }}>
          <Inp label="Date"        type="date"   value={expForm.date}        onChange={v => setExpForm({...expForm, date:v})}/>
          <Sel label="Type"        value={expForm.type}        onChange={v => setExpForm({...expForm, type:v})}        options={EXP_TYPES}/>
          <Sel label="Category"    value={expForm.category}    onChange={v => setExpForm({...expForm, category:v})}    options={EXP_CATS}/>
          <Inp label="Description" value={expForm.description} onChange={v => setExpForm({...expForm, description:v})}/>
          <Inp label="Amount (R)"  type="number" value={expForm.amount}      onChange={v => setExpForm({...expForm, amount:v})}/>
          <Inp label="Reference"   value={expForm.reference||""}  onChange={v => setExpForm({...expForm, reference:v})}/>
          <Sel label="Paid by"     value={expForm.paidBy||"Business account"} onChange={v => setExpForm({...expForm, paidBy:v})} options={["Business account","Personal card","Petty cash","EFT","Other"]}/>
          <div style={{ paddingTop:20 }}><Chk label="VAT included" checked={expForm.vatIncluded} onChange={v => setExpForm({...expForm, vatIncluded:v})}/></div>
          <div style={{ paddingTop:14, gridColumn:"5/7" }}>
            <button className="btn-o" style={{ width:"100%", padding:11 }} onClick={saveExpense}>＋ Add Entry</button>
          </div>
        </div>
        <div style={{ overflowX:"auto" }}>
          <table>
            <thead className="tbl-hdr"><tr><th>Date</th><th>Type</th><th>Category</th><th>Description</th><th>Amount</th><th>VAT</th><th>Paid By</th><th>Ref</th><th></th></tr></thead>
            <tbody>
              {expenses.length === 0 && <tr><td colSpan={9} style={{ textAlign:"center", color:"var(--muted)", fontStyle:"italic" }}>No entries. Add income or expenses above.</td></tr>}
              {expenses.slice().reverse().map(e => (
                <tr key={e.id}>
                  <td style={{ fontSize:12 }}>{e.date}</td>
                  <td><ExpTypeBadge t={e.type}/></td>
                  <td style={{ fontSize:12 }}>{e.category}</td>
                  <td style={{ fontWeight:500, fontSize:13 }}>{e.description}</td>
                  <td style={{ fontWeight:700, color: e.type==="Expense" ? "var(--danger)" : "var(--wind)" }}>{R(e.amount)}</td>
                  <td style={{ fontSize:12 }}>{e.vatIncluded ? R(e.amount/115*15) : "—"}</td>
                  <td style={{ fontSize:12 }}>{e.paidBy||"—"}</td>
                  <td style={{ fontSize:12 }}>{e.reference||"—"}</td>
                  <td><button className="btn-r" onClick={() => delExpense(e.id)}>✕</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Lesson structures ── */}
      <div className="card">
        <ST c="Lesson Structures & Pricing"/>
        <div style={{ overflowX:"auto", marginBottom:16 }}>
          <table>
            <thead className="tbl-hdr"><tr><th>Name</th><th>Type</th><th>Days</th><th>Hrs/Day</th><th>Price (R)</th><th>Active</th></tr></thead>
            <tbody>
              {structs.map(s => (
                <tr key={s.id}>
                  <td><input value={s.name} onChange={e => setStructs(structs.map(x => x.id===s.id ? {...x,name:e.target.value} : x))} className="inp" style={{ minWidth:180 }}/></td>
                  <td><select value={s.pricingType} onChange={e => setStructs(structs.map(x => x.id===s.id ? {...x,pricingType:e.target.value} : x))} className="inp" style={{ minWidth:110, cursor:"pointer" }}>{["Fixed","Hourly","Custom"].map(o=><option key={o}>{o}</option>)}</select></td>
                  <td><input type="number" value={s.days}        onChange={e => setStructs(structs.map(x => x.id===s.id ? {...x,days:Number(e.target.value||0)} : x))} className="inp" style={{ width:60 }}/></td>
                  <td><input type="number" value={s.hoursPerDay} onChange={e => setStructs(structs.map(x => x.id===s.id ? {...x,hoursPerDay:Number(e.target.value||0)} : x))} className="inp" style={{ width:60 }}/></td>
                  <td><input type="number" value={s.unitPrice}   onChange={e => setStructs(structs.map(x => x.id===s.id ? {...x,unitPrice:Number(e.target.value||0)} : x))} className="inp" style={{ width:100, fontWeight:700 }}/></td>
                  <td><input type="checkbox" checked={s.active}  onChange={e => setStructs(structs.map(x => x.id===s.id ? {...x,active:e.target.checked} : x))} style={{ width:18, height:18, cursor:"pointer" }}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ background:"#f8fafc", borderRadius:14, padding:14, border:"1.5px solid #e8edf3" }}>
          <div style={{ fontFamily:"Syne,sans-serif", fontWeight:700, marginBottom:10, fontSize:14 }}>Add new structure</div>
          <AddStructRow onAdd={s => setStructs([...structs, {...s, id:uid(), active:true}])}/>
        </div>
      </div>

      {/* ── Roadmap ── */}
      <div className="card">
        <ST c="Stage 2 Roadmap"/>
        <div className="g2">
          {[
            ["Waiver / Medical Checklist",   "Track waiver, medical notes, emergency contact, swimming ability."],
            ["Weather Cancellation Tracking", "Separate reporting for wind/weather-related cancellations."],
            ["Client Progress Notes",         "Instructors log body drag, water start, riding both directions."],
            ["Proper User Roles",             "Owner, Office, Finance, Instructor with different access."],
            ["Full Data Export / Backup",     "Export all records as CSV/JSON for backup."],
            ["Audit Log",                     "Who changed what and when across all records."],
          ].map(([t, d]) => (
            <div key={t} style={{ background:"#f8fafc", borderRadius:14, padding:12, border:"1.5px solid #e8edf3" }}>
              <div style={{ fontWeight:700, fontSize:13, marginBottom:3 }}>{t}</div>
              <div style={{ fontSize:12, color:"var(--muted)" }}>{d}</div>
              <div style={{ marginTop:7, background:"var(--ol)", color:"var(--od)", borderRadius:8, padding:"2px 9px", fontSize:10, fontWeight:700, display:"inline-block" }}>Stage 2</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* helper: add instructor form (local state, self-contained) */
function AddNewInstructor({ onAdd }) {
  const { useState } = React;
  const [name, setName] = useState("");
  const [rate, setRate] = useState(200);
  return (
    <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" className="inp" style={{ flex:1, minWidth:120 }}/>
      <input type="number" value={rate} onChange={e => setRate(e.target.value)} placeholder="R/hr" className="inp" style={{ width:90 }}/>
      <button className="btn-o" onClick={() => {
        if (!name.trim()) return;
        onAdd({ id:uid(), name:name.trim(), phone:"", email:"", qualification:"", hourlyRate:Number(rate||0), active:true, payNotes:"" });
        setName(""); setRate(200);
      }}>Add</button>
    </div>
  );
}
