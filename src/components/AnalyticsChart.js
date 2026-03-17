import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale } from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale);

function AnalyticsChart() {

  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr"],
    datasets: [
      {
        label: "Revenue",
        data: [3000, 4500, 3800, 5200],
        backgroundColor: "#3b82f6"
      }
    ]
  };

  return (
    <div style={{ marginTop: "40px" }}>
      <h2>Revenue Analytics</h2>
      <Bar data={data} />
    </div>
  );
}

export default AnalyticsChart;