import { useEffect, useState } from "react";
import api from "../api";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/dashboard").then(setStats).catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!stats) return <p>Loading...</p>;

  return (
    <div className="cards">
      {Object.entries(stats).map(([label, value]) => (
        <div className="box" key={label}>
          <h2>{value}</h2>
          <p>{label}</p>
        </div>
      ))}
    </div>
  );
}
