// @ts-nocheck
import React, { useState, useEffect } from "react";
import TaskTimer from "../assets/TaskTimer";
import { convertMillis } from "../form/ListItem";
import { GetAllTasks } from "../network/Task";

const formatTime = (input) => {
  const date = new Date(input);
  if (isNaN(date.getTime())) return "-";
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
};

const Dashboard = () => {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("employeeRecords");
    if (saved) {
      setRecords(JSON.parse(saved));
    } else {
      GetAllTasks()
        .then((fetched) => {
          setRecords(fetched);
          localStorage.setItem("employeeRecords", JSON.stringify(fetched));
        })
        .catch((error) => {
          console.log("Error fetching tasks:", error);
        });
    }
  }, []);

  const addRecord = (record) => {
    const updated = [...records, record];
    setRecords(updated);
    localStorage.setItem("employeeRecords", JSON.stringify(updated));
  };

  const deleteRecord = (id) => {
    const updated = records.filter((r) => r.id !== id);
    setRecords(updated);
    localStorage.setItem("employeeRecords", JSON.stringify(updated));
  };

  const groupByDate = () => {
    const grouped = {};
    const sorted = [...records].sort(
      (a, b) => new Date(b.endTime) - new Date(a.endTime)
    );
    sorted.forEach((r) => {
      const date = new Date(r.endTime).toLocaleDateString();
      if (!grouped[date]) grouped[date] = [];
      grouped[date].push(r);
    });
    return grouped;
  };

  const grouped = groupByDate();

  return (
    <div style={{ display: "flex", padding: "20px", gap: "10px" }}>
      {/* LEFT COLUMN: Records */}
      <div
        style={{
          width: "20%",
          overflowY: "auto",
          height: "90vh",
          background: "#f4f4f4",
          padding: "10px",
          borderRadius: "8px",
        }}
      >
        <h3>Employee Data</h3>
        {Object.entries(grouped).map(([date, recs]) => (
          <div key={date}>
            <h4 style={{ borderBottom: "1px solid #ccc" }}>ðŸ“… {date}</h4>
            {recs.map((rec) => (
              <div
                key={rec.id}
                style={{
                  background: "#fff",
                  marginBottom: "10px",
                  padding: "10px",
                  borderRadius: "6px",
                }}
              >
                <p><strong>Name:</strong> {rec.ownerId}</p>
                <p><strong>Position:</strong> {rec.position}</p>
                <p><strong>Task:</strong> {rec.task}</p>
                <p><strong>Start:</strong> {formatTime(rec.startTime)}</p>
                <p><strong>End:</strong> {formatTime(rec.endTime)}</p>
                <p>
                  <strong>Duration:</strong>{" "}
                  {convertMillis(
                    new Date(rec.startTime).getTime(),
                    new Date(rec.endTime).getTime()
                  )}
                </p>
                <button
                  onClick={() => deleteRecord(rec.id)}
                  style={{
                    color: "white",
                    background: "red",
                    border: "none",
                    padding: "4px 10px",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* RIGHT COLUMN: Task Timers */}
      <div style={{ width: "65%" }}>
        <TaskTimer onTaskEnd={addRecord} />
      </div>
    </div>
  );
};

export default Dashboard;

