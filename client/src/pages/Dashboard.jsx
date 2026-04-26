import { useEffect,useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar.jsx";
import ExpenseForm from "../components/ExpenseForm.jsx";
import Chart from "../components/Chart.jsx";

export default function Dashboard(){
  const [expenses,setExpenses]=useState([]);

  const load=async()=>{
    const res=await API.get("/expenses");
    setExpenses(res.data);
  };

  useEffect(()=>{load()},[]);

  return(
    <div className="p-6 max-w-6xl mx-auto">
      <Navbar />

      <div className="grid md:grid-cols-2 gap-6">
        <ExpenseForm refresh={load}/>
        <Chart expenses={expenses}/>
      </div>
    </div>
  );
}