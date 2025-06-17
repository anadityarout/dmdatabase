import React, { useState, useEffect } from "react";

const TaskTimer = ({ onTaskEnd }) => {
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [task, setTask] = useState("");
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [liveDuration, setLiveDuration] = useState("0h 0m 0s");

  // Update live duration every second after start
  useEffect(() => {
    if (!startTime || endTime) {
      // Stop timer if not started or ended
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
    setStartTime(new Date());
    setEndTime(null);
  };

  const handleEnd = () => {
    const end = new Date();
    setEndTime(end);
    const durationMs = end - startTime;
    const seconds = Math.floor((durationMs / 1000) % 60);
    const minutes = Math.floor((durationMs / 1000 / 60) % 60);
    const hours = Math.floor(durationMs / 1000 / 60 / 60);

    const duration = `${hours}h ${minutes}m ${seconds}s`;

    onTaskEnd({
      id: Date.now(),
      taskTitle: task,
      name,
      position,
      startTime: startTime.toString(),
      endTime: end.toString(),
      duration,
    });

    // Reset inputs and timers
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
        background: "#fefefe",
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        maxWidth: "400px",
      }}
    >
      <h2>🛠 Task Timer</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <label>
          <strong>Task Name:</strong>
          <input
            type="text"
            placeholder="Enter task name"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            style={{ width: "100%", padding: "8px", marginTop: "4px" }}
          />
        </label>

        <label>
          <strong>Name:</strong>
          <input
            type="text"
            placeholder="Enter employee name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ width: "100%", padding: "8px", marginTop: "4px" }}
          />
        </label>

        <label>
          <strong>Position:</strong>
          <input
            type="text"
            placeholder="Enter position"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            style={{ width: "100%", padding: "8px", marginTop: "4px" }}
          />
        </label>

        <div>
          <p>
            <strong>Start Time:</strong>{" "}
            {startTime ? new Date(startTime).toLocaleTimeString() : "-"}
          </p>
          <p>
            <strong>End Time:</strong>{" "}
            {endTime ? new Date(endTime).toLocaleTimeString() : "-"}
          </p>
          <p>
            <strong>Live Duration:</strong> {liveDuration}
          </p>
        </div>

        {!startTime && (
          <button
            onClick={handleStart}
            style={{ padding: "10px", background: "green", color: "#fff", border: "none" }}
          >
            Start Task
          </button>
        )}

        {startTime && !endTime && (
          <button
            onClick={handleEnd}
            style={{ padding: "10px", background: "red", color: "#fff", border: "none" }}
          >
            End Task
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskTimer;
