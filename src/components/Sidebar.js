import { NavLink } from "react-router-dom";
import "../styles/layout.css";

function Sidebar() {
  const navItems = [
    { label: "Dashboard", path: "/" },
    { label: "Users", path: "/users" },
    { label: "Orders", path: "/orders" },
    { label: "Analytics", path: "/analytics" },
  ];

  return (
    <div className="sidebar">
      <h2>Admin Panel</h2>
      <ul>
        {navItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;