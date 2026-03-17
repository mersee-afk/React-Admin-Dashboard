import "../styles/layout.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Admin Panel</h2>

      <ul>
        <li>Dashboard</li>
        <li>Users</li>
        <li>Orders</li>
        <li>Analytics</li>
      </ul>
    </div>
  );
}

export default Sidebar;