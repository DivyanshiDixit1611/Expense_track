import { useEffect,useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar.jsx";

export default function Expenses(){
  const [expenses,setExpenses]=useState([]);

  const load=async()=>{
    const res=await API.get("/expenses");
    setExpenses(res.data);
  };

  const del=async(id)=>{
    await API.delete(`/expenses/${id}`);
    load();
  };

  useEffect(()=>{load()},[]);

  return(
    <div className="p-6 max-w-6xl mx-auto">
      <Navbar />

      <div className="card">
        <h2 className="mb-4 font-semibold dark:text-white">
          All Expenses
        </h2>

        {expenses.map(e=>(
          <div key={e._id}
            className="flex justify-between p-3 mb-2 rounded
            bg-gray-50 dark:bg-gray-700">

            <span className="dark:text-white">
              ₹{e.amount} — {e.category}
            </span>

            <button onClick={()=>del(e._id)}
              className="text-red-500 text-sm">
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}