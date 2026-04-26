import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Chart({ expenses }) {
  const map = {};

  expenses.forEach((e) => {
    map[e.category] = (map[e.category] || 0) + Number(e.amount);
  });

  // ✅ Detect dark mode
  const isDark = document.documentElement.classList.contains("dark");

  // 🎨 Light mode colors (bright)
  const lightColors = [
    "#6366F1", // indigo
    "#22C55E", // green
    "#F59E0B", // amber
    "#EF4444", // red
    "#3B82F6", // blue
    "#A855F7", // purple
    "#14B8A6", // teal
  ];

  // 🌙 Dark mode colors (softer / muted)
  const darkColors = [
    "#818CF8", // soft indigo
    "#4ADE80", // soft green
    "#FBBF24", // soft amber
    "#F87171", // soft red
    "#60A5FA", // soft blue
    "#C084FC", // soft purple
    "#2DD4BF", // soft teal
  ];

  const data = {
    labels: Object.keys(map),
    datasets: [
      {
        data: Object.values(map),
        backgroundColor: isDark ? darkColors : lightColors,
        borderWidth: 1,
        borderColor: isDark ? "#1f2937" : "#ffffff"
      }
    ]
  };

  return (
    <div className="card">
      <h3 className="mb-3 dark:text-white">Analytics</h3>
      <Pie data={data} />
    </div>
  );
}