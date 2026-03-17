import Sidebar from "../components/Sidebar";
import DataTable from "../components/DataTable";
import "../styles/layout.css";

function Users() {
  return (
    <div className="layout">

      <Sidebar />

      <div className="main">
        <h1>Users</h1>
        <DataTable />
      </div>

    </div>
  );
}

export default Users;