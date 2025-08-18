import React, { useState, useEffect } from 'react';

const defaultEmployees = [
  "Bharti", "Shalabh Agarwal", "Ajay Sharma", "Dinesh Kumar Gupta", "Sunil Singh Gusain", "Rajneet Kaur",
  "Suresh Chandra", "Hema Singh", "Astha Rai", "Shubham Badola", "Sapna Rodiyal",
  "Harshita Upadhaya", "Zanul Zafer", "Ravi Kapoor", "Gaurav Kumar", "Karan Rathor",
  "Sonali Panwar", "Ajay Kumar Kamboj", "Rahul Kumar", "Vivek Pandey", "Anaditya Rout"
];

const EmployeeList = ({ notifyAdmin }) => {
  const [employeeList, setEmployeeList] = useState([]);
  const [messages, setMessages] = useState({});
  const [editingIndex, setEditingIndex] = useState(null);
  const [editedName, setEditedName] = useState('');
  const [newEmployee, setNewEmployee] = useState('');

  // Load from localStorage or default
  useEffect(() => {
    const stored = localStorage.getItem('employeeList');
    if (stored) {
      setEmployeeList(JSON.parse(stored));
    } else {
      setEmployeeList(defaultEmployees);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('employeeList', JSON.stringify(employeeList));
  }, [employeeList]);

  const handleMessageChange = (name, message) => {
    setMessages(prev => ({ ...prev, [name]: message }));
  };

  const handleSend = (name) => {
    if (!messages[name] || messages[name].trim() === '') return;

    notifyAdmin(`💬 Message to ${name}: "${messages[name]}"`);
    setMessages(prev => ({ ...prev, [name]: '' }));
  };

  const handleEdit = (index) => {
    setEditingIndex(index);
    setEditedName(employeeList[index]);
  };

  const handleSaveEdit = (index) => {
    const updated = [...employeeList];
    updated[index] = editedName.trim();
    setEmployeeList(updated);
    setEditingIndex(null);
  };

  const handleAddEmployee = () => {
    if (newEmployee.trim() !== '') {
      setEmployeeList(prev => [...prev, newEmployee.trim()]);
      setNewEmployee('');
    }
  };

  return (
    <div>
      <h2>👥 Employee Directory</h2>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Add new employee"
          value={newEmployee}
          onChange={(e) => setNewEmployee(e.target.value)}
        />
        <button
          onClick={handleAddEmployee}
          style={{
            marginLeft: '10px',
            padding: '6px 12px',
            backgroundColor: '#10b981',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Add Employee
        </button>
      </div>

      <ul style={{ padding: 0, listStyle: 'none' }}>
        {employeeList.map((name, index) => (
          <li key={index} style={{ marginBottom: '16px' }}>
            {editingIndex === index ? (
              <>
                <input
                  type="text"
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                />
                <button
                  onClick={() => handleSaveEdit(index)}
                  style={{
                    marginLeft: '8px',
                    padding: '4px 10px',
                    backgroundColor: '#6366f1',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px'
                  }}
                >
                  Save
                </button>
              </>
            ) : (
              <>
                <strong>{name}</strong>
                <button
                  onClick={() => handleEdit(index)}
                  style={{
                    marginLeft: '10px',
                    padding: '4px 10px',
                    backgroundColor: '#f59e0b',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px'
                  }}
                >
                  Edit
                </button>
              </>
            )}

            <div style={{ marginTop: '6px' }}>
              <input
                type="text"
                placeholder="Type a message..."
                value={messages[name] || ''}
                onChange={(e) => handleMessageChange(name, e.target.value)}
              />
              <button
                onClick={() => handleSend(name)}
                style={{
                  marginLeft: '8px',
                  padding: '6px 12px',
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Send Message
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EmployeeList;
