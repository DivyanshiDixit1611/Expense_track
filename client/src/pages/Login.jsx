import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const navigate=useNavigate();

  const login=async()=>{
    const res=await API.post("/auth/login",{email,password});
    localStorage.setItem("token",res.data.token);
    navigate("/dashboard");
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="card w-80">

        <h2 className="text-center mb-4 font-semibold dark:text-white">
          Login
        </h2>

        <input className="input" placeholder="Email"
          onChange={e=>setEmail(e.target.value)} />

        <input type="password" className="input" placeholder="Password"
          onChange={e=>setPassword(e.target.value)} />

        <button onClick={login} className="btn-gradient w-full">
          Login
        </button>

        <p className="text-sm text-center mt-3 dark:text-gray-300">
          No account? <Link to="/register" className="text-blue-500">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}