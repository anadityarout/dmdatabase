// components/Payments/PaymentStatus.jsx
import React, { useState } from 'react';

const PaymentStatus = () => {
  const [projects, setProjects] = useState([
    { name: 'Project Alpha', status: 'Pending' },
    { name: 'Project Beta', status: 'Cleared' }
  ]);

  const toggleStatus = (index) => {
    const updated = [...projects];
    updated[index].status = updated[index].status === 'Pending' ? 'Cleared' : 'Pending';
    setProjects(updated);
  };

  return (
    <div>
      <h2>Payment Status</h2>
      {projects.map((project, i) => (
        <div key={i} style={{ border: '1px solid #ddd', margin: '10px 0', padding: '10px' }}>
          <strong>{project.name}</strong>
          <p>Status: <span style={{ color: project.status === 'Cleared' ? 'green' : 'orange' }}>{project.status}</span></p>
          <button onClick={() => toggleStatus(i)}>
            Mark as {project.status === 'Pending' ? 'Cleared' : 'Pending'}
          </button>
        </div>
      ))}
    </div> 
  );
};

export default PaymentStatus;
