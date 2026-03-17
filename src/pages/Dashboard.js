import Sidebar from "../components/Sidebar";
import DashboardCards from "../components/DashboardCards";
import AnalyticsChart from "../components/AnalyticsChart";
import DataTable from "../components/DataTable";
import DarkModeToggle from "../components/DarkModeToggle";
import "../styles/layout.css";

function Dashboard() {
  return (
    <div className="layout">

      <Sidebar />

      <div className="main">

        <DarkModeToggle />

        <h1>Dashboard</h1>

        <DashboardCards />

        <AnalyticsChart />

        <DataTable />

      </div>

    </div>
  );
}

export default Dashboard;