// src/components/jobs/JobTable.jsx
// 🚧 Wired with ApplicationFormModal + dummy services

import React, { useState } from "react";
import ApplicationFormModal from "../forms/ApplicationFormModal";
import PrimaryButton from "../common/buttons/PrimaryButton";

const JobTable = ({ jobs }) => {
  const [isApplying, setIsApplying] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(null);

  const handleApply = (jobId) => {
    setSelectedJobId(jobId);
    setIsApplying(true);
  };

  return (
    <div className="overflow-x-auto border rounded-xl shadow">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="px-4 py-2">Title</th>
            <th className="px-4 py-2">Company</th>
            <th className="px-4 py-2">Location</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr key={job.id} className="border-t hover:bg-gray-50">
              <td className="px-4 py-2">{job.title}</td>
              <td className="px-4 py-2">{job.company || "Unknown Co."}</td>
              <td className="px-4 py-2">{job.location || "Remote"}</td>
              <td className="px-4 py-2">
                <PrimaryButton onClick={() => handleApply(job.id)}>
                  Apply
                </PrimaryButton>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      {isApplying && selectedJobId && (
        <ApplicationFormModal
          jobId={selectedJobId}
          onClose={() => {
            setIsApplying(false);
            setSelectedJobId(null);
          }}
        />
      )}
    </div>
  );
};

export default JobTable;



// import React from "react";
// import JobTableRow from "./JobTableRow";

// export default function JobTable({ jobs = [], onSelect, onSort, sortConfig }) {
// function header(label, key){
//     const dir = sortConfig?.key === key ? (sortConfig.direction === "asc" ? "▲" : "▼") : "";
//     return <button className="btn" onClick={() => onSort?.(key)}>{label} {dir}</button>;
//   }
//   if (!jobs.length) return <div className="muted">No jobs</div>;
//   return (
//     <table className="table">
//       <thead>
//         <tr>
//         <th>{header("Title", "title")}</th>
//         <th>{header("Company", "company")}</th>
//         <th>{header("Location", "location")}</th>
//         <th>{header("Salary", "salary")}</th>
//         <th>Benefits</th>
//         </tr>
//       </thead>
//       <tbody>
//       {jobs.map((j) => <JobTableRow key={j.id} job={j} onSelect={onSelect} />)}
//       </tbody>
//     </table>
//   );
// }