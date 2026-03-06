import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Login(){

  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");

  const navigate = useNavigate();

  const login = async () => {

  try{

    const res = await API.post("/auth/login",{
      username,
      password
    });

    console.log("LOGIN RESPONSE:", res.data);

    if(res.data.user_id){

      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("user_id", res.data.user_id);

      navigate("/dashboard");

    }else{

      alert("Login response missing user_id");

    }

  }catch(err){

    console.log(err);
    alert("Login failed");

  }

};

  return(

    <div className="auth-page">

      <div className="auth-card">

        <h2 className="auth-title">Fleet Login</h2>

        <input
        placeholder="Username"
        onChange={(e)=>setUsername(e.target.value)}
        />

        <input
        type="password"
        placeholder="Password"
        onChange={(e)=>setPassword(e.target.value)}
        />

        <button className="auth-btn" onClick={login}>
          Login
        </button>

        <p className="auth-link">

          No account? <a href="/register">Register</a>

        </p>

      </div>

    </div>

  );
}