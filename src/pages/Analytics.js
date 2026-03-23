import Sidebar from "../components/Sidebar";
import DarkModeToggle from "../components/DarkModeToggle";
import {
  Bar,
  Line,
  Doughnut,
} from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  LineElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import "../styles/layout.css";
import "../styles/analytics.css";

ChartJS.register(
  BarElement, LineElement, ArcElement,
  CategoryScale, LinearScale, PointElement,
  Tooltip, Legend
);

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

const revenueData = {
  labels: months,
  datasets: [{
    label: "Revenue ($)",
    data: [3000, 4500, 3800, 5200, 4900, 6100],
    backgroundColor: "#38bdf8",
    borderRadius: 6,
  }],
};

const usersData = {
  labels: months,
  datasets: [{
    label: "New Users",
    data: [120, 180, 150, 210, 195, 260],
    borderColor: "#818cf8",
    backgroundColor: "rgba(129,140,248,0.15)",
    tension: 0.4,
    fill: true,
    pointBackgroundColor: "#818cf8",
  }],
};

const trafficData = {
  labels: ["Organic", "Direct", "Referral", "Social"],
  datasets: [{
    data: [42, 28, 18, 12],
    backgroundColor: ["#38bdf8", "#818cf8", "#34d399", "#fb923c"],
    borderWidth: 0,
  }],
};

const chartOptions = {
  responsive: true,
  plugins: { legend: { display: false } },
  scales: { y: { beginAtZero: true } },
};

const lineOptions = {
  responsive: true,
  plugins: { legend: { display: false } },
  scales: { y: { beginAtZero: true } },
};

const doughnutOptions = {
  responsive: true,
  plugins: {
    legend: { position: "bottom", labels: { padding: 16, font: { size: 13 } } },
  },
};

const statCards = [
  { label: "Avg. Revenue / Month", value: "$4,583", icon: "📈" },
  { label: "Avg. New Users / Month", value: "186", icon: "👥" },
  { label: "Top Traffic Source", value: "Organic", icon: "🔍" },
  { label: "Peak Month", value: "June", icon: "🏆" },
];

function Analytics() {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main">
        <DarkModeToggle />
        <h1>Analytics</h1>

        {/* Stat Cards */}
        <div className="cards" style={{ marginTop: "16px" }}>
          {statCards.map((c) => (
            <div className="card" key={c.label}>
              <span className="card-icon">{c.icon}</span>
              <h3>{c.label}</h3>
              <p>{c.value}</p>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="analytics-grid">
          <div className="chart-card">
            <h2>Monthly Revenue</h2>
            <Bar data={revenueData} options={chartOptions} />
          </div>

          <div className="chart-card">
            <h2>New Users Growth</h2>
            <Line data={usersData} options={lineOptions} />
          </div>

          <div className="chart-card doughnut-card">
            <h2>Traffic Sources</h2>
            <div className="doughnut-wrap">
              <Doughnut data={trafficData} options={doughnutOptions} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;