import React from "react";
export function ChartLegend({ items = [] }) {
  return (
    <div className="row">
      {items.map((it) => (
        <span key={it.label} className="badge">{it.label}</span>
      ))}
    </div>
  );
}

