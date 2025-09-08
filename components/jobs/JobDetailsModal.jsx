import React from "react";
export default function JobDetailsModal({ job, onClose }) {
  if (!job) return null;
  return (
    <div className="card">
      <h3>{job.title}</h3>
      <p>{job.description || "Longer description here…"}</p>
      <button className="btn" onClick={onClose}>Close</button>
    </div>
  );
}






// src/components/jobs/JobDetailsModal.jsx
// import React from "react";
// import { Modal, Button } from "react-bootstrap";

// const JobDetailsModal = ({ show, onHide, job }) => {
//   if (!job) return null;

//   return (
//     <Modal show={show} onHide={onHide} centered>
//       <Modal.Header closeButton>
//         <Modal.Title>{job.title}</Modal.Title>
//       </Modal.Header>
//       <Modal.Body>
//         <p><strong>Company:</strong> {job.company?.name}</p>
//         <p><strong>Location:</strong> {job.location}</p>
//         <p><strong>Salary:</strong> {job.salary}</p>
//         <p>{job.description}</p>
//       </Modal.Body>
//       <Modal.Footer>
//         <Button variant="secondary" onClick={onHide}>Close</Button>
//       </Modal.Footer>
//     </Modal>
//   );
// };

// export default JobDetailsModal;