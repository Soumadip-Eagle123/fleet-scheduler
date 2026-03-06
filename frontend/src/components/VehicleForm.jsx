import { useState } from "react";
import API from "../api/api";

export default function VehicleForm(){

  const [name,setName] = useState("");
  const [type,setType] = useState("");
  const [capacity,setCapacity] = useState("");
  const [score,setScore] = useState("");

  const addVehicle = async () => {

    const userId = localStorage.getItem("user_id");

    try{

      await API.post(`/vehicle/add_vehicle?user_id=${userId}`,{
        vehicle_name:name,
        vehicle_type:type,
        capacity:Number(capacity),
        health_score:Number(score)
      });

      alert("Vehicle Added");

      setName("");
      setType("");
      setCapacity("");
      setScore("");

    }catch(err){
      console.log(err);
      alert("Error adding vehicle");
    }

  };

  return(

    <div>

      <h3>Add Vehicle</h3>

      <p>Enter vehicle details below:</p>

      <input
        placeholder="Vehicle Name (example: Truck A)"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />

      <input
        placeholder="Vehicle Type (Truck / Van)"
        value={type}
        onChange={(e)=>setType(e.target.value)}
      />

      <input
        placeholder="Capacity in kg (example: 1000)"
        value={capacity}
        onChange={(e)=>setCapacity(e.target.value)}
      />

      <input
        placeholder="Health Score (0 - 100)"
        value={score}
        onChange={(e)=>setScore(e.target.value)}
      />

      <button onClick={addVehicle}>
        Add Vehicle
      </button>

    </div>
  );
}