import Navbar from "./Navbar";
import React, { useEffect, useState } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

export default function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/activity")
      .then(res => res.json())
      .then(setData);

    socket.on("update", (newData) => {
      setData(prev => [...prev, newData]);
    });
  }, []);

  return (
    <>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <h1>📊 Dashboard</h1>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px"
        }}>
          {data.map((item, i) => (
            <div key={i} style={{
              background: "#1e293b",
              color: "white",
              padding: "15px",
              borderRadius: "10px"
            }}>
              <h3>{item.site}</h3>
              <p>{(item.time / 60000).toFixed(2)} mins</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}