// src/components/forms/ApplicationFormModal.jsx
// 🚧 Uses dummy applicationService (replace later with real API calls)

import React, { useState } from "react";
import { createApplication } from "../../services/applicationService";
import PrimaryButton from "../common/buttons/PrimaryButton";

const ApplicationFormModal = ({ jobId, onClose }) => {
  const [name, setName] = useState("");
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await createApplication({
        jobId,
        applicant: name,
      }); // 🚧 dummy service
      setStatus("success");
      setName("");
      if (onClose) onClose(); // close modal after submit
    } catch (error) {
      console.error("Error applying:", error);
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
      <div className="bg-white p-6 rounded-xl shadow-lg w-96">
        <h2 className="text-xl font-semibold mb-4">Apply for Job</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your name"
            className="w-full border rounded p-2 mb-3"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <PrimaryButton type="submit" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Application"}
          </PrimaryButton>
        </form>

        {status === "success" && (
          <p className="text-green-600 mt-3">Application submitted 🎉</p>
        )}
        {status === "error" && (
          <p className="text-red-600 mt-3">Something went wrong ❌</p>
        )}

        <button
          className="mt-4 text-sm text-gray-600 hover:underline"
          onClick={onClose}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default ApplicationFormModal;


// import React, { useState } from "react";
// import TextInput from "./inputs/TextInput";

// export default function ApplicationFormModal({ onSubmit, onClose }){
// const [form, setForm] = useState({ name:"", email:"" });
// function update(k, v){ setForm(f => ({...f, [k]: v})); }
// function submit(e){ e.preventDefault(); console.log("ApplicationFormModal.submit", form); onSubmit?.(form); }
//   return (
//     <form className="stack card" onSubmit={submit}>
//       <h3>New Application</h3>
//       <TextInput label="Name" value={form.name} onChange={(e)=>update("name", e.target.value)} required />
//       <TextInput label="Email" type="email" value={form.email} onChange={(e)=>update("email", e.target.value)} required />
//       <div className="row">
//         <button className="btn" type="button" onClick={onClose}>Cancel</button>
//         <button className="btn btn-primary">Submit</button>
//       </div>
//     </form>
//   );
// }