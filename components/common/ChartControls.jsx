import React from "react";

const ChartControls = ({ chartType, setChartType, range, setRange }) => {
  return (
    <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
      {/* Chart Type Toggle */}
      <div className="btn-group" role="group">
        <button
          className={`btn btn-sm ${chartType === "bar" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setChartType("bar")}
        >
          Bar
        </button>
        <button
          className={`btn btn-sm ${chartType === "line" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setChartType("line")}
        >
          Line
        </button>
      </div>

      {/* Time Range Toggle */}
      <div className="btn-group" role="group">
        {["daily", "weekly", "monthly", "yearly"].map((r) => (
          <button
            key={r}
            className={`btn btn-sm ${range === r ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setRange(r)}
          >
            {r.charAt(0).toUpperCase() + r.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ChartControls;