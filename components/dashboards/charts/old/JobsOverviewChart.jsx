import React, { useState, useEffect } from "react";
import ChartControls from "../common/ChartControls";
import { Bar, Line } from "react-chartjs-2";
import axios from "axios";

const JobsOverviewChart = () => {
  const [chartType, setChartType] = useState("bar");
  const [range, setRange] = useState("monthly");
  const [data, setData] = useState(null);

  // Fetch data from backend
  const fetchData = async () => {
    try {
      const res = await axios.get(`/api/jobs/stats?range=${range}`, { withCredentials: true });
      console.log("JobsOverviewChart data:", res.data); // ✅ stays for debugging
      setData(res.data);
    } catch (error) {
      console.error("Error fetching jobs stats", error);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 60000); // auto-refresh every 60s
    return () => clearInterval(interval);
  }, [range]);

  const chartData = {
    labels: data?.labels || ["No Data"],
    datasets: [
      {
        label: "Jobs Posted",
        data: data?.values || [0],
        backgroundColor: "rgba(54,162,235,0.6)",
        borderColor: "rgba(54,162,235,1)",
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="card p-3 shadow-sm h-100">
      <h5 className="mb-3">📊 Jobs Overview</h5>

      <ChartControls
        chartType={chartType}
        setChartType={setChartType}
        range={range}
        setRange={setRange}
      />

      {chartType === "bar" ? (
        <Bar data={chartData} />
      ) : (
        <Line data={chartData} />
      )}
    </div>
  );
};

export default JobsOverviewChart;

