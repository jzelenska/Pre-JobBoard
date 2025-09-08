import React, { useState } from "react";
import TextInput from "./inputs/TextInput";

export default function CompanyFormModal({ onSubmit, onClose }){
  const [form, setForm] = useState({ name:"", website:"" });
  function update(k, v){ setForm(f => ({...f, [k]: v})); }
  function submit(e){ e.preventDefault(); console.log("CompanyFormModal.submit", form); onSubmit?.(form); }
  return (
    <form className="stack card" onSubmit={submit}>
      <h3>Company</h3>
      <TextInput label="Name" value={form.name} onChange={(e)=>update("name", e.target.value)} required />
      <TextInput label="Website" value={form.website} onChange={(e)=>update("website", e.target.value)} />
      <div className="row">
        <button className="btn" type="button" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary">Save</button>
      </div>
    </form>
  );
}