import { useEffect,useState } from "react";
import API from "../api/api";

export default function JobAssignments(){

  const [jobs,setJobs] = useState([]);

  useEffect(()=>{

    fetchJobs();

  },[]);

  const fetchJobs = async () => {

    const userId = localStorage.getItem("user_id");

    try{

      const res = await API.get(`/job/list?user_id=${userId}`);

      setJobs(res.data);

    }catch(err){

      console.log(err);

    }

  };

  return(

    <div>

      <h2>Job Assignments</h2>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>Job Name</th>
            <th>Required Capacity</th>
            <th>Vehicle Assigned</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>

          {jobs.map((job)=>(
            <tr key={job.job_id}>

              <td>{job.job_name}</td>

              <td>{job.required_capacity}</td>

              <td>{job.assigned_vehicle_id}</td>

              <td>{job.status}</td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>

  );
}