import { useState } from "react";
import Users from "./Users";
import Products from "./Products";
import Orders from "./Orders";

const tabs = ["users", "products", "orders"];

export default function App() {
  const [tab, setTab] = useState("users");

  return (
    <div className="wrap">
      <h1>Store Admin</h1>

      <nav className="tabs">
        {tabs.map((t) => (
          <button
            key={t}
            className={tab === t ? "active" : ""}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </nav>

      {tab === "users" && <Users />}
      {tab === "products" && <Products />}
      {tab === "orders" && <Orders />}
    </div>
  );
}
