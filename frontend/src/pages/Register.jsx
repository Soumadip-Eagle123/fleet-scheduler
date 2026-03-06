import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Register(){

  const [username,setUsername] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const navigate = useNavigate();

  const register = async () => {

    try{

      await API.post("/auth/register",{
        username,
        email,
        password
      });

      alert("Account created!");

      navigate("/");

    }catch(err){

      alert("Registration failed");

    }

  };

  return(

    <div className="auth-page">

      <div className="auth-card">

        <h2 className="auth-title">Create Account</h2>

        <input
        placeholder="Username"
        onChange={(e)=>setUsername(e.target.value)}
        />

        <input
        placeholder="Email"
        onChange={(e)=>setEmail(e.target.value)}
        />

        <input
        type="password"
        placeholder="Password"
        onChange={(e)=>setPassword(e.target.value)}
        />

        <button className="auth-btn" onClick={register}>
          Register
        </button>

        <p className="auth-link">

          Already registered? <a href="/">Login</a>

        </p>

      </div>

    </div>

  );
}