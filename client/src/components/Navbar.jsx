import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

 const toggleDark = () => {
  const html = document.documentElement;

  html.classList.toggle("dark");

  localStorage.setItem(
    "theme",
    html.classList.contains("dark") ? "dark" : "light"
  );

  // force refresh UI
  window.location.reload();
};
  return (
    <div className="flex justify-between items-center p-4 rounded-xl mb-6
      bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow">

      <h1 className="font-semibold">Expense Tracker</h1>

      <div className="flex gap-4 text-sm">
        <button onClick={()=>navigate("/dashboard")}>Dashboard</button>
        <button onClick={()=>navigate("/expenses")}>Expenses</button>
        <button onClick={toggleDark}>Theme</button>

        <button
          onClick={()=>{
            localStorage.removeItem("token");
            navigate("/");
          }}
          className="bg-white/20 px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}