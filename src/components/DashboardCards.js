import { useEffect, useState } from "react";
import { getUsers } from "../services/api";
import "../styles/cards.css";

const STATIC_CARDS = [
  { label: "Total Orders", value: "320", icon: "📦" },
  { label: "Total Revenue", value: "$12,000", icon: "💰" },
];

function DashboardCards() {
  const [totalUsers, setTotalUsers] = useState(null);

  useEffect(() => {
    getUsers()
      .then((data) => setTotalUsers(data.length))
      .catch(() => setTotalUsers("N/A"));
  }, []);

  const cards = [
    { label: "Total Users", value: totalUsers ?? "...", icon: "👤" },
    ...STATIC_CARDS,
  ];

  return (
    <div className="cards">
      {cards.map((card) => (
        <div className="card" key={card.label}>
          <span className="card-icon">{card.icon}</span>
          <h3>{card.label}</h3>
          <p>{card.value}</p>
        </div>
      ))}
    </div>
  );
}

export default DashboardCards;