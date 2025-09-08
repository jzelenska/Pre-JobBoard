import React from "react";

export default function Pagination({ page, totalPages, onPage }) {
if (totalPages <= 1) return null;
return (
<div className="row" role="navigation" aria-label="Pagination">
<button className="btn" onClick={() => onPage(Math.max(1, page - 1))} disabled={page === 1}>
Prev
</button>
<span className="muted">Page {page} / {totalPages}</span>
<button className="btn" onClick={() => onPage(Math.min(totalPages, page + 1))} disabled={page === totalPages}>
Next
</button>
</div>
);
}





// export default function Pagination({ totalPages, currentPage, setPage }) {
//   const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

//   return (
//     <div style={{ marginTop: 20 }}>
//       {pages.map(page => (
//         <button
//           key={page}
//           onClick={() => setPage(page)}
//           style={{
//             margin: "0 5px",
//             background: currentPage === page ? "#333" : "#fff",
//             color: currentPage === page ? "#fff" : "#000"
//           }}
//         >
//           {page}
//         </button>
//       ))}
//     </div>
//   );
// }
