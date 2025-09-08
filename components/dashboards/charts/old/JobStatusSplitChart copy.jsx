import React, { useEffect, useState } from "react";
import { Bar, Line } from "react-chartjs-2";
import axios from "axios";

const JobStatusSplitChart = () => {
  const [data, setData] = useState(null);
  const [chartType, setChartType] = useState("bar");

  useEffect(() => {
    const fetchStatusData = async () => {
      try {
        const res = await axios.get("/api/jobs/get", { withCredentials: true });
        console.log("📊 Job status data (raw):", res.data);

        if (res.data.jobs) {
          const activeJobs = res.data.jobs.filter((job) => !job.archived).length;
          const archivedJobs = res.data.jobs.filter((job) => job.archived).length;

          setData({
            labels: ["Active", "Archived"],
            datasets: [
              {
                label: "Jobs",
                data: [activeJobs, archivedJobs],
                backgroundColor: ["#36A2EB", "#FF6384"],
              },
            ],
          });
        }
      } catch (err) {
        console.error("❌ Error fetching job status split:", err);
      }
    };

    fetchStatusData();
  }, []);

  return (
    <div className="card shadow-sm p-3 mb-4">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h5 className="mb-0">Job Status Split</h5>
        <div>
          <button
            className={`btn btn-sm ${chartType === "bar" ? "btn-primary" : "btn-outline-primary"} me-2`}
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
      </div>

      {data ? (
        chartType === "bar" ? (
          <Bar data={data} options={{ responsive: true, maintainAspectRatio: false }} height={250} />
        ) : (
          <Line data={data} options={{ responsive: true, maintainAspectRatio: false }} height={250} />
        )
      ) : (
        <p>Loading chart...</p>
      )}
    </div>
  );
};

export default JobStatusSplitChart;
