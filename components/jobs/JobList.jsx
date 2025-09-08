// src/components/jobs/JobList.jsx
// 🚧 Uses dummy jobService (replace later with real API calls)

import React, { useEffect, useState } from "react";
import { getJobs } from "../../services/jobService";
import JobCard from "./JobCard";
import LoadingSpinner from "../common/LoadingSpinner";
import EmptyState from "../common/EmptyState";

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchJobs() {
      try {
        const data = await getJobs(); // 🚧 dummy service call
        setJobs(data);
      } catch (error) {
        console.error("Error loading jobs:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchJobs();
  }, []);

  if (loading) return <LoadingSpinner />;
  if (!jobs.length) return <EmptyState message="No jobs available yet." />;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
};

export default JobList;



// import React from "react";
// import JobCard from "./JobCard";
// export default function JobList({ jobs = [] }) {
//   if (!jobs.length) return <div className="muted">No jobs found.</div>;
//   return <div className="space-y">{jobs.map((j) => <JobCard key={j.id} job={j} />)}</div>;
// }
