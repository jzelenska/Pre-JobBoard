import React from "react";
export default function ApplicantListModal({ applicants = [], onClose }){
  return (
    <div className="card">
    <h3>Applicants</h3>
    {!applicants.length ? <div className="muted">No applicants yet.</div> : (
      <ul>
      {applicants.map(a => <li key={a.id}>{a.name} — {a.email}</li>)}
      </ul>
    )}
    <button className="btn" onClick={onClose}>Close</button>
    </div>
  );
}