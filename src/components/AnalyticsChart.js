import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function AnalyticsChart() {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr"],
    datasets: [
      {
        label: "Revenue",
        data: [3000, 4500, 3800, 5200],
        backgroundColor: "#38bdf8",
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, grid: { color: "#f1f5f9" } },
    },
  };

  return (
    <div style={{ marginTop: "40px", maxWidth: "600px" }}>
      <h2>Revenue Analytics</h2>
      <Bar data={data} options={options} />
    </div>
  );
}

export default AnalyticsChart;