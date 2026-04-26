import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [form,setForm]=useState({});
  const navigate=useNavigate();

  const register=async()=>{
    await API.post("/auth/register",form);
    navigate("/");
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="card w-80">

        <h2 className="text-center mb-4 font-semibold dark:text-white">
          Register
        </h2>

        <input className="input" placeholder="Name"
          onChange={e=>setForm({...form,name:e.target.value})} />

        <input className="input" placeholder="Email"
          onChange={e=>setForm({...form,email:e.target.value})} />

        <input type="password" className="input" placeholder="Password"
          onChange={e=>setForm({...form,password:e.target.value})} />

        <button onClick={register} className="btn-gradient w-full">
          Register
        </button>

        <p className="text-sm text-center mt-3 dark:text-gray-300">
          Already? <Link to="/" className="text-blue-500">Login</Link>
        </p>
      </div>
    </div>
  );
}