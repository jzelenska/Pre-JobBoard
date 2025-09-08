import React from "react";
export default function JobTableRow({ job, onSelect }) {
  return (
    <tr onClick={() => onSelect?.(job)} style={{ cursor: "pointer" }}>
      <td>{job.title}</td>
      <td>{job.company}</td>
      <td>{job.location}</td>
      <td>{job.salary || "—"}</td>
      <td>{(job.benefits || []).join(", ")}</td>
    </tr>
  );
}