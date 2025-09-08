import React, { useState } from "react";
import TextInput from "./inputs/TextInput";
import SelectInput from "./inputs/SelectInput";
import DateInput from "./inputs/DateInput";
import Checkbox from "./inputs/Checkbox";

export default function JobFormModal({ onSubmit, onClose }){
  const [form, setForm] = useState({ title:"", company:"", location:"", type:"full", remote:false, postedAt: "" });
  function update(k, v){ setForm(f => ({...f, [k]: v})); }
  function submit(e){ e.preventDefault(); console.log("JobFormModal.submit", form); onSubmit?.(form); }
  return (
    <form className="stack card" onSubmit={submit}>
      <h3>Create Job</h3>
      <TextInput label="Title" value={form.title} onChange={(e)=>update("title", e.target.value)} required />
      <TextInput label="Company" value={form.company} onChange={(e)=>update("company", e.target.value)} required />
      <TextInput label="Location" value={form.location} onChange={(e)=>update("location", e.target.value)} />
      <SelectInput label="Type" value={form.type} onChange={(e)=>update("type", e.target.value)}>
        <option value="full">Full-time</option>
        <option value="part">Part-time</option>
        <option value="contract">Contract</option>
      </SelectInput>
      <Checkbox label="Remote" checked={form.remote} onChange={(e)=>update("remote", e.target.checked)} />
      <DateInput label="Posted at" value={form.postedAt} onChange={(e)=>update("postedAt", e.target.value)} />
      <div className="row">
        <button className="btn" type="button" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary">Create</button>
      </div>
    </form>
  );
}