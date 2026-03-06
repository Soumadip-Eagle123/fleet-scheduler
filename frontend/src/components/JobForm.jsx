import { useState } from "react";
import API from "../api/api";

export default function JobForm(){

  const [job,setJob] = useState("");
  const [capacity,setCapacity] = useState("");
  const [priority,setPriority] = useState("");

  const createJob = async () => {

    try{

      const userId = localStorage.getItem("user_id");

      const res = await API.post(`/job/create_job?user_id=${userId}`,{
        job_name: job,
        required_capacity: Number(capacity),
        priority: Number(priority)
      });

      alert("Job Created");
window.location.reload();

      console.log(res.data);

      // clear inputs
      setJob("");
      setCapacity("");
      setPriority("");

    }
    catch(err){

      console.error(err);
      alert("Error creating job");

    }

  };

  return(

    <div>

      <h3>Create Job</h3>

      <p>Enter job requirements:</p>

      <input
        placeholder="Job Name (example: Deliver Electronics)"
        value={job}
        onChange={(e)=>setJob(e.target.value)}
      />

      <br/><br/>

      <input
        placeholder="Required Capacity (kg)"
        value={capacity}
        onChange={(e)=>setCapacity(e.target.value)}
      />

      <br/><br/>

      <input
        placeholder="Priority (1 = High, 5 = Low)"
        value={priority}
        onChange={(e)=>setPriority(e.target.value)}
      />

      <br/><br/>

      <button onClick={createJob}>
        Create Job
      </button>

    </div>
  );
}