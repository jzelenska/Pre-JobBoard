import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import axios from "axios";

const JobConversionRateChart = () => {
  const [conversionData, setConversionData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchConversionRates = async () => {
      try {
        const res = await axios.get("/api/applications/conversion-rate", {
          withCredentials: true,
        });
        console.log("Conversion rate data:", res.data); // 🔍 debug
        setConversionData(res.data);
      } catch (err) {
        console.error("Error fetching conversion rate:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchConversionRates();
  }, []);

  if (loading) return <p className="text-gray-500">Loading chart...</p>;

  const labels = conversionData.map((job) => job.title);

  const data = {
    labels,
    datasets: [
      {
        label: "Applied",
        data: conversionData.map((job) => job.applied),
        borderColor: "rgba(54, 162, 235, 1)",
        backgroundColor: "rgba(54, 162, 235, 0.2)",
        fill: false,
      },
      {
        label: "Checked",
        data: conversionData.map((job) => job.checked),
        borderColor: "rgba(255, 206, 86, 1)",
        backgroundColor: "rgba(255, 206, 86, 0.2)",
        fill: false,
      },
      {
        label: "Invited",
        data: conversionData.map((job) => job.invited),
        borderColor: "rgba(75, 192, 192, 1)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        fill: false,
      },
      {
        label: "Hired",
        data: conversionData.map((job) => job.hired),
        borderColor: "rgba(153, 102, 255, 1)",
        backgroundColor: "rgba(153, 102, 255, 0.2)",
        fill: false,
      },
      {
        label: "Rejected",
        data: conversionData.map((job) => job.rejected),
        borderColor: "rgba(255, 99, 132, 1)",
        backgroundColor: "rgba(255, 99, 132, 0.2)",
        fill: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      tooltip: {
        callbacks: {
          label: (context) => `${context.dataset.label}: ${context.raw}`,
        },
      },
    },
    scales: {
      y: { beginAtZero: true, title: { display: true, text: "Applicants" } },
      x: { title: { display: true, text: "Job Titles" } },
    },
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mt-6">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">
        Job Conversion Rate
      </h2>
      <div className="h-80">
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default JobConversionRateChart;