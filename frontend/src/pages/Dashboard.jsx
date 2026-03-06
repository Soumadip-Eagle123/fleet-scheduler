import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import VehicleForm from "../components/VehicleForm";
import JobForm from "../components/JobForm";
import JobAssignments from "../components/JobAssignments";
import FleetOverview from "../components/FleetOverview";

export default function Dashboard(){

  const [page,setPage] = useState("vehicles");
  const [open,setOpen] = useState(false);

  const navigate = useNavigate();

  // check login
  useEffect(()=>{

    const userId = localStorage.getItem("user_id");

    if(!userId){
      navigate("/", { replace: true });
    }

  },[]);


  const changePage = (p) => {
    setPage(p);
    setOpen(false);   // closes sidebar automatically
  };


  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user_id");

    navigate("/");
  };


  return(

    <div className="dashboard">

      {/* MENU BUTTON */}

      <button
        className="menu-btn"
        onClick={()=>setOpen(!open)}
      >
        ☰
      </button>


      {/* SIDEBAR */}

      <div className={`sidebar ${open ? "open" : ""}`}>

        <div className="sidebar-top">

          <h2>Fleet System</h2>

          <p onClick={()=>changePage("vehicles")}>
            Add Vehicle
          </p>

          <p onClick={()=>changePage("jobs")}>
            Create Job
          </p>

          <p onClick={()=>changePage("assignments")}>
            Job Assignments
          </p>

        </div>


        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>

      </div>



      {/* MAIN CONTENT */}

      <div className="content">

        <div className="card">

          <FleetOverview/>

          {page === "vehicles" && <VehicleForm/>}

          {page === "jobs" && <JobForm/>}

          {page === "assignments" && <JobAssignments/>}

        </div>

      </div>

    </div>

  );

}