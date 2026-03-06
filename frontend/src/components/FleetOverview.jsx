import { useEffect,useState } from "react";
import API from "../api/api";

export default function FleetOverview(){

  const [jobs,setJobs] = useState([]);

  useEffect(()=>{

    loadJobs();

  },[]);

  const loadJobs = async () => {

    const userId = localStorage.getItem("user_id");

    try{

      const res = await API.get(`/job/list?user_id=${userId}`);

      setJobs(res.data);

    }catch(err){

      console.log(err);

    }

  };

  const assigned = jobs.filter(j => j.status === "assigned").length;

  return(

    <div>

      <div className="stats-grid">

        <div className="stat-card">
          <h3>Total Jobs</h3>
          <p>{jobs.length}</p>
        </div>

        <div className="stat-card">
          <h3>Assigned Jobs</h3>
          <p>{assigned}</p>
        </div>

        <div className="stat-card">
          <h3>Pending Jobs</h3>
          <p>{jobs.length - assigned}</p>
        </div>

      </div>


      <div className="assignments">

        <h3>Fleet Assignment</h3>

        {jobs.map(job => (

          <div key={job.job_id} className="assignment-row">

            <span className="job-name">
              {job.job_name}
            </span>

            <span className="arrow">
              ➜
            </span>

            <span className={`vehicle ${job.status}`}>
              Vehicle {job.assigned_vehicle_id || "None"}
            </span>

          </div>

        ))}

      </div>

    </div>

  );
}