import React from "react";
export default function DashboardSummary({ items = [] }){
  if (!items.length) items = [
    { label: "Total Jobs", value: 24 },
    { label: "Applications", value: 102 },
    { label: "Interviews", value: 9 },
  ];
  return (
    <div className="row">
      {items.map((it) => (
        <div key={it.label} className="card" style={{ minWidth: 160 }}>
          <div className="muted">{it.label}</div>
          <div style={{ fontSize: 24, fontWeight: 700 }}>{it.value}</div>
        </div>
      ))}
    </div>
  );
}
