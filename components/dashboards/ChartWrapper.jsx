import React from "react";
export default function ChartWrapper({ title, children }){
  return (
    <div className="card">
      <strong>{title}</strong>
      <div style={{ marginTop: 8 }}>{children}</div>
    </div>
  );
}
