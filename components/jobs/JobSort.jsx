import React from "react";
export default function JobSort({ value, onChange }){
  return (
    <select className="input" value={value} onChange={(e)=>onChange?.(e.target.value)}>
      <option value="recent">Most Recent</option>
      <option value="salary">Highest Salary</option>
      <option value="company">Company A→Z</option>
    </select>
  );
}