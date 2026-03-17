import "../styles/cards.css";

function DashboardCards() {
  return (
    <div className="cards">

      <div className="card">
        <h3>Total Users</h3>
        <p>1200</p>
      </div>

      <div className="card">
        <h3>Total Orders</h3>
        <p>320</p>
      </div>

      <div className="card">
        <h3>Total Revenue</h3>
        <p>$12,000</p>
      </div>

    </div>
  );
}

export default DashboardCards;