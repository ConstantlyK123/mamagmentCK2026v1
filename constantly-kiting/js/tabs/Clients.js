/* ════════════════════════════════════════════════
   tabs/Clients.js
════════════════════════════════════════════════ */

function TabClients({ clients, cRes, cs, setCs, clientTab, setClientTab, cForm, setCForm, EC, saveClient, deleteClient }) {
  return (
    <div className="fi sec">
      {clientTab === "list" && (
        <>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:10 }}>
            <div style={{ position:"relative", flex:1, maxWidth:360 }}>
              <span style={{ position:"absolute", left:12, top:11, color:"#9ca3af" }}>🔍</span>
              <input value={cs} onChange={e => setCs(e.target.value)} className="inp" style={{ paddingLeft:36 }} placeholder="Search clients…"/>
            </div>
            <button className="btn-o" onClick={() => { setCForm(EC); setClientTab("edit"); }}>＋ Add Client</button>
          </div>

          <div className="card">
            <ST c={`Clients (${cRes.length})`}/>
            <div style={{ overflowX:"auto" }}>
              <table>
                <thead className="tbl-hdr">
                  <tr><th>Name</th><th>Country</th><th>Phone</th><th>Email</th><th>Experience</th><th>Waiver</th><th>Source</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {cRes.map(c => (
                    <tr key={c.id}>
                      <td style={{ fontWeight:600 }}>{c.firstName} {c.lastName}</td>
                      <td>{c.country || "—"}</td>
                      <td>{c.phone || "—"}</td>
                      <td style={{ fontSize:12 }}>{c.email || "—"}</td>
                      <td><span className="chip" style={{ fontSize:10 }}>{c.experience}</span></td>
                      <td>
                        {c.waiverSigned
                          ? <span style={{ color:"var(--wind)",   fontWeight:700, fontSize:12 }}>✓ Signed</span>
                          : <span style={{ color:"var(--warn)",   fontWeight:700, fontSize:12 }}>⚠ Missing</span>}
                      </td>
                      <td style={{ fontSize:12 }}>{c.marketingSource || "—"}</td>
                      <td>
                        <div style={{ display:"flex", gap:6 }}>
                          <button className="btn-g" style={{ padding:"5px 10px", fontSize:12 }} onClick={() => { setCForm({...c}); setClientTab("edit"); }}>Edit</button>
                          <button className="btn-r" style={{ padding:"5px 10px" }} onClick={() => deleteClient(c.id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {cRes.length === 0 && (
                    <tr><td colSpan={8} style={{ textAlign:"center", color:"var(--muted)", fontStyle:"italic" }}>No clients found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {clientTab === "edit" && (
        <div className="card" style={{ maxWidth:800 }}>
          <ST c={cForm.id ? "Edit Client" : "Add Client"}/>
          <div className="g2">
            <Inp label="First name *" value={cForm.firstName}       onChange={v => setCForm({...cForm, firstName:v})}/>
            <Inp label="Last name *"  value={cForm.lastName}        onChange={v => setCForm({...cForm, lastName:v})}/>
            <Inp label="Phone"        value={cForm.phone}           onChange={v => setCForm({...cForm, phone:v})}/>
            <Inp label="Email"        value={cForm.email}           onChange={v => setCForm({...cForm, email:v})}/>
            <Inp label="Country"      value={cForm.country}         onChange={v => setCForm({...cForm, country:v})}/>
            <Sel label="Gender"       value={cForm.gender}          onChange={v => setCForm({...cForm, gender:v})} options={["Not provided","Male","Female","Non-binary","Prefer not to say"]}/>
            <Sel label="Experience"   value={cForm.experience}      onChange={v => setCForm({...cForm, experience:v})} options={["Complete beginner","Tried once before","Can body drag","Can water start","Riding both directions","Refresher"]}/>
            <Sel label="Marketing source" value={cForm.marketingSource} onChange={v => setCForm({...cForm, marketingSource:v})} options={["Website","Instagram","Google","Referral","Walk-in","WhatsApp","Email","Returning client","Other"]}/>
            <Sel label="Travel reason" value={cForm.travelReason}  onChange={v => setCForm({...cForm, travelReason:v})} options={["Holiday","Kitesurfing trip","Local resident","Business","Other"]}/>
            <Inp label="Emergency contact (name & phone)" value={cForm.emergencyContact||""} onChange={v => setCForm({...cForm, emergencyContact:v})}/>
            <div style={{ display:"flex", flexDirection:"column", gap:10, paddingTop:16 }}>
              <Chk label="Privacy consent ✓"  checked={cForm.privacyConsent}  onChange={v => setCForm({...cForm, privacyConsent:v})}/>
              <Chk label="Waiver signed ✓"    checked={cForm.waiverSigned||false} onChange={v => setCForm({...cForm, waiverSigned:v})}/>
              <Chk label="Wants newsletter"   checked={cForm.wantsNewsletter} onChange={v => setCForm({...cForm, wantsNewsletter:v})}/>
            </div>
          </div>
          <div style={{ display:"flex", gap:10, marginTop:16 }}>
            <button className="btn-o" onClick={saveClient}>{cForm.id ? "Save changes" : "Add client"}</button>
            <button className="btn-g" onClick={() => { setClientTab("list"); setCForm(EC); }}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
