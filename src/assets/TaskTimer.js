import React, { useState, useEffect } from "react";
import { CreateTask, EndTask }  from "../network/Task";

const employeeList = [
  { name: "Anaditya Rout", position: "Software Devloper" },
  { name: "Bharti Chhabra", position: "Executive Director" },
  { name: "Shalabh Agarwal", position: "Associate Director" },
  { name: "Vivek Pandey", position: "IT,Admin" },
  { name: "Hema Singh", position: "Admin" },
  { name: "Dinesh Gupta", position: "Technical Head" },
  { name: "Karan Rathore", position: "Bim Moduler" },
  { name: "Zanul Zafer", position: "Graphic Coordinator" },
  { name: "Subham Badola", position: "Senior Graphic Coordinator" },
  { name: "Suresh Chandra", position: "Visulizer" },
  { name: "Rahul Kumar", position: "Document Coordinator" },
  { name: "Ajay Kamboj", position: "Assistant designer and draftsman" },
  { name: "Gaurav Kumar", position: "Assistant designer and draftsman" },
  { name: "Sunil Gussain", position: "Technical Manager" },
  { name: "Sapna Rodiyal", position: "Senoir Specilization" },
  { name: "Ravi Kapoor", position: "Graphic designer" },
  { name: "Ajay Sharma", position: "Senior Lighting Designer" },
  { name: "Harshita Upadhiya", position: "Assistant Designer" },
  { name: "Sonali Panwar", position: "Design Coordinator" },
  { name: "Astha Rai", position: "Assistant Lighting Designer" },
  { name: "Rajneet Kaur", position: "Operation Manager" },
  
  
];

const TaskTimer = ({ onTaskEnd }) => {
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [task, setTask] = useState("");
  const [currentTask, setCurrentTask] = useState();
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [liveDuration, setLiveDuration] = useState("0h 0m 0s");

  // Update live duration every second after start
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
    CreateTask(task)
      .then(task => {
        console.log("XXXX task: " + JSON.stringify(task))
        setCurrentTask(task);
      })
      .catch(error => {
        console.log("Error: " + error)
      })
    
    setStartTime(new Date());
    setEndTime(null);
  };

  const handleEnd = () => {
    EndTask(currentTask.id)
      .then(task => {
        console.log("XXXX task: " + JSON.stringify(task))
      })
      .catch(error => {
        console.log("Error: " + error)
      })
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
            onChange={(e) => {
              const inputName = e.target.value;
              setName(inputName);

              const matchedEmployee = employeeList.find(
                (emp) => emp.name.toLowerCase() === inputName.trim().toLowerCase()
              );

              setPosition(matchedEmployee ? matchedEmployee.position : "");
            }}
            style={{ width: "100%", padding: "8px", marginTop: "4px" }}
          />
        </label>

        <p>
          <strong>Position:</strong> {position || "-"}
        </p>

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
            style={{
              padding: "10px",
              background: "green",
              color: "#fff",
              border: "none",
              cursor: "pointer",
            }}
          >
            Start Task
          </button>
        )}

        {startTime && !endTime && (
          <button
            onClick={handleEnd}
            style={{
              padding: "10px",
              background: "red",
              color: "#fff",
              border: "none",
              cursor: "pointer",
            }}
          >
            End Task
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskTimer;
