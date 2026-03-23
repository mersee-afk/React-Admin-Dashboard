import Sidebar from "../components/Sidebar";
import DarkModeToggle from "../components/DarkModeToggle";
import "../styles/layout.css";
import "../styles/orders.css";

const ordersData = [
  { id: "#ORD-001", customer: "Leanne Graham", product: "Laptop Pro", amount: "$1,200", status: "Delivered", date: "2024-01-15" },
  { id: "#ORD-002", customer: "Ervin Howell", product: "Wireless Mouse", amount: "$45", status: "Pending", date: "2024-01-18" },
  { id: "#ORD-003", customer: "Clementine Bauch", product: "Mechanical Keyboard", amount: "$180", status: "Shipped", date: "2024-01-20" },
  { id: "#ORD-004", customer: "Patricia Lebsack", product: "Monitor 4K", amount: "$650", status: "Delivered", date: "2024-01-22" },
  { id: "#ORD-005", customer: "Chelsey Dietrich", product: "USB-C Hub", amount: "$89", status: "Cancelled", date: "2024-01-23" },
  { id: "#ORD-006", customer: "Dennis Schulist", product: "Webcam HD", amount: "$120", status: "Pending", date: "2024-01-25" },
  { id: "#ORD-007", customer: "Kurtis Weissnat", product: "Headphones", amount: "$220", status: "Shipped", date: "2024-01-26" },
  { id: "#ORD-008", customer: "Nicholas Runolfsdottir", product: "Desk Lamp", amount: "$60", status: "Delivered", date: "2024-01-28" },
];

const statusColors = {
  Delivered: { background: "#dcfce7", color: "#16a34a" },
  Pending:   { background: "#fef9c3", color: "#ca8a04" },
  Shipped:   { background: "#dbeafe", color: "#2563eb" },
  Cancelled: { background: "#fee2e2", color: "#dc2626" },
};

function Orders() {
  const total = ordersData.length;
  const delivered = ordersData.filter((o) => o.status === "Delivered").length;
  const pending = ordersData.filter((o) => o.status === "Pending").length;
  const revenue = ordersData
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + parseFloat(o.amount.replace("$", "").replace(",", "")), 0);

  const summaryCards = [
    { label: "Total Orders", value: total, icon: "📦" },
    { label: "Delivered", value: delivered, icon: "✅" },
    { label: "Pending", value: pending, icon: "⏳" },
    { label: "Revenue", value: `$${revenue.toLocaleString()}`, icon: "💰" },
  ];

  return (
    <div className="layout">
      <Sidebar />
      <div className="main">
        <DarkModeToggle />
        <h1>Orders</h1>

        {/* Summary Cards */}
        <div className="cards" style={{ marginTop: "16px" }}>
          {summaryCards.map((c) => (
            <div className="card" key={c.label}>
              <span className="card-icon">{c.icon}</span>
              <h3>{c.label}</h3>
              <p>{c.value}</p>
            </div>
          ))}
        </div>

        {/* Orders Table */}
        <div className="table-container">
          <h2>Order List</h2>
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {ordersData.map((order) => (
                <tr key={order.id}>
                  <td><span className="order-id">{order.id}</span></td>
                  <td>{order.customer}</td>
                  <td>{order.product}</td>
                  <td><strong>{order.amount}</strong></td>
                  <td>
                    <span className="status-badge" style={statusColors[order.status]}>
                      {order.status}
                    </span>
                  </td>
                  <td>{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Orders;