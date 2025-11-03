// @ts-nocheck
import React, { useState, useEffect } from "react";
import { CreateTask, CompleteTask } from "../network/Task";

// Employee list
const employeeList = [
  { name: "Anaditya Rout", position: "Software Developer" },
  { name: "Bharti Chhabra", position: "Executive Director" },
  { name: "Shalabh Agarwal", position: "Associate Director" },
  { name: "Vivek Pandey", position: "IT,Admin" },
  { name: "Hema Singh", position: "Admin" },
  { name: "Dinesh Gupta", position: "Technical Head" },
  { name: "Karan Rathore", position: "Bim Moduler" },
  { name: "Zanul Zafer", position: "Graphic Coordinator" },
  { name: "Subham Badola", position: "Senior Graphic Coordinator" },
  { name: "Suresh Chandra", position: "Visualizer" },
  { name: "Rahul Kumar", position: "Document Coordinator" },
  { name: "Ajay Kamboj", position: "Assistant designer and draftsman" },
  { name: "Gaurav Kumar", position: "Assistant designer and draftsman" },
  { name: "Sunil Gussain", position: "Technical Manager" },
  { name: "Sapna Rodiyal", position: "Senior Specialization" },
  { name: "Ravi Kapoor", position: "Graphic designer" },
  { name: "Ajay Sharma", position: "Senior Lighting Designer" },
  { name: "Harshita Upadhiya", position: "Assistant Designer" },
  { name: "Sonali Panwar", position: "Design Coordinator" },
  { name: "Astha Rai", position: "Assistant Lighting Designer" },
  { name: "Rajneet Kaur", position: "Operation Manager" },
  { name: "Arkapravo De", position: "Lighting Engineer" },
];

const SingleTimer = ({
  id,
  displayIndex,
  onRemove,
  onStartSuccess,
  onTaskEnd,
}) => {
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [task, setTask] = useState("");
  const [currentTask, setCurrentTask] = useState(null);
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [liveDuration, setLiveDuration] = useState("0h 0m 0s");

  useEffect(() => {
    if (!startTime || endTime) {
      setLiveDuration("0h 0m 0s");
      return;
    }

    const interval = setInterval(() => {
      const now = new Date();
      const durationMs = now - startTime;
      const seconds = Math.floor((durationMs / 1000) % 60);
      const minutes = Math.floor((durationMs / 1000 / 60) % 60);
      const hours = Math.floor(durationMs / 1000 / 60 / 60);
      setLiveDuration(`${hours}h ${minutes}m ${seconds}s`);
    }, 1000);

    return () => clearInterval(interval);
  }, [startTime, endTime]);

  const handleStart = () => {
    if (!task || !name) {
      alert("Please enter both task name and employee name.");
      return;
    }

    CreateTask(task)
      .then((taskData) => {
        setCurrentTask(taskData);
        setStartTime(new Date());
        onStartSuccess();
      })
      .catch((error) => {
        console.log("Error creating task:", error);
      });
  };

  const handleEnd = () => {
    if (!currentTask) return;

    CompleteTask(currentTask.id).catch(console.log);
    const end = new Date();
    setEndTime(end);

    const record = {
      id: currentTask.id,
      task: task,
      ownerId: name,
      position: position,
      startTime: startTime,
      endTime: end,
    };

    if (typeof onTaskEnd === "function") {
      onTaskEnd(record);
    }

    // Reset form
    setCurrentTask(null);
    setName("");
    setPosition("");
    setTask("");
    setStartTime(null);
    setEndTime(null);
    setLiveDuration("0h 0m 0s");
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        width: "100%",
        maxWidth: "320px",
        boxSizing: "border-box",
      }}
    >
      <h3>ðŸ•’ Timer #{displayIndex}</h3>

      <label>
        <strong>Task Name:</strong>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={{ width: "100%", padding: "8px", marginTop: "4px" }}
        />
      </label>

      <label>
        <strong>Name:</strong>
        <input
          type="text"
          value={name}
          onChange={(e) => {
            const val = e.target.value;
            setName(val);
            const match = employeeList.find(
              (emp) => emp.name.toLowerCase() === val.toLowerCase()
            );
            setPosition(match ? match.position : "");
          }}
          style={{ width: "100%", padding: "8px", marginTop: "4px" }}
        />
      </label>

      <p><strong>Position:</strong> {position || "-"}</p>
      <p><strong>Start:</strong> {startTime ? startTime.toLocaleTimeString() : "-"}</p>
      <p><strong>End:</strong> {endTime ? endTime.toLocaleTimeString() : "-"}</p>
      <p><strong>Live:</strong> {liveDuration}</p>

      {!startTime && (
        <button
          onClick={handleStart}
          style={{
            marginTop: "10px",
            background: "green",
            color: "#fff",
            padding: "10px",
            border: "none",
            cursor: "pointer",
            width: "100%",
          }}
        >
          â–¶ï¸ Start Task
        </button>
      )}

      {startTime && !endTime && (
        <button
          onClick={handleEnd}
          style={{
            marginTop: "10px",
            background: "red",
            color: "#fff",
            padding: "10px",
            border: "none",
            cursor: "pointer",
            width: "100%",
          }}
        >
          â¹ End Task
        </button>
      )}

      <button
        onClick={() => onRemove(id)}
        style={{
          marginTop: "10px",
          background: "#555",
          color: "#fff",
          padding: "8px",
          border: "none",
          cursor: "pointer",
          width: "100%",
        }}
      >
        âŒ Remove Timer
      </button>
    </div>
  );
};

const TaskTimer = ({ onTaskEnd }) => {
  const [timers, setTimers] = useState([{ id: Date.now(), hasStarted: false }]);
  const [allowAdd, setAllowAdd] = useState(false);

  const handleStartSuccess = (index) => {
    const updated = [...timers];
    updated[index].hasStarted = true;
    setTimers(updated);
    setAllowAdd(true); // enable +Add button forever
  };

  const addTimer = () => {
    setTimers((prev) => [...prev, { id: Date.now(), hasStarted: false }]);
  };

  const removeTimer = (id) => {
    setTimers((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Task Timers</h2>

      {allowAdd && (
        <button
          onClick={addTimer}
          style={{
            marginBottom: "20px",
            background: "#007bff",
            color: "#fff",
            padding: "10px 16px",
            fontSize: "16px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          âž• Add Task Timer
        </button>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
        }}
      >
        {timers.map((timer, index) => (
          <SingleTimer
            key={timer.id}
            id={timer.id}
            displayIndex={index + 1}
            onRemove={removeTimer}
            onStartSuccess={() => handleStartSuccess(index)}
            onTaskEnd={onTaskEnd}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskTimer;

