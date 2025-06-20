import React, { useState,  } from "react";
import TaskTimer from "../assets/TaskTimer";
import { convertMillis } from "../form/ListItem";
import { GetAllTasks } from "../network/Task";

const Dashboard = () => {
  React.useEffect(() => {
    GetAllTasks()
      .then(setRecords)
      .catch(error => {
        console.log("Error: " + error)
      });
  }, []);

  const [records, setRecords] = useState(() => {
    const saved = localStorage.getItem("employeeRecords");
    return saved ? JSON.parse(saved) : [];
  });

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
    records.forEach(r => {
      const date = new Date(r.endTime).toLocaleDateString();
      if (!grouped[date]) grouped[date] = [];
      grouped[date].push(r);
    });
    return grouped;
  };

  const grouped = groupByDate();

  return (
    <div style={{ display: "flex", padding: "20px", gap: "20px" }}>
      {/* Left Column - Employee Data */}
      <div style={{ width: "35%", overflowY: "auto", height: "90vh", background: "#f4f4f4", padding: "10px", borderRadius: "8px" }}>
        <h3>Employee Data</h3>

        {Object.entries(grouped).map(([date, recs]) => (
          <div key={date}>
            <h4 style={{ borderBottom: "1px solid #ccc" }}>📅 {date}</h4>
            {recs.map((rec) => (
              <div key={rec.id} style={{ background: "#fff", marginBottom: "10px", padding: "10px", borderRadius: "6px" }}>
                <p><strong>Task:</strong> {rec.id}</p>
                <p><strong>Name:</strong> {rec.ownerId}</p>
                <p><strong>Position:</strong> {rec.position}</p>
                <p><strong>Start:</strong> {new Date(new Number(rec.startTime)).toLocaleTimeString()}</p>
                <p><strong>End:</strong> {new Date(new Number(rec.endTime)).toLocaleTimeString()}</p>
                <p><strong>Duration:</strong> {convertMillis(rec.startTime, rec.endTime)}</p>
                <button onClick={() => deleteRecord(rec.id)} style={{ color: "white", background: "red", border: "none", padding: "4px 10px", borderRadius: "4px", cursor: "pointer" }}>
                  Delete
                </button>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Middle Column - Task Timer */}
      <div style={{ width: "65%" }}>
        <TaskTimer onTaskEnd={addRecord} />
      </div>
    </div>
  );
};

export default Dashboard;
console.log("hello world");