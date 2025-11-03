// @ts-nocheck
import { useState, useEffect } from 'react';
import { GetAllUsers } from '../network/User';

export enum Role {
  DIRECTOR,
  EMPLOYEE
}

export interface User {
  userId: string;
  name: string;
  role: Role;
}

const EmployeeList = ({ notifyAdmin }) => {
  const [userList, setEmployeeList] = useState<User[]>([]);
  const [messages, setMessages] = useState({});
  const [editingIndex, setEditingIndex] = useState(null);
  const [editedName, setEditedName] = useState('');
  const [newEmployee, setNewEmployee] = useState<User>();

  // Load from localStorage or default
  useEffect(() => {
    GetAllUsers()
      .then(setEmployeeList)
      .catch(error => {
        console.log("Error fetching users: " + error);

      })
  }, []);

  useEffect(() => {
    localStorage.setItem('employeeList', JSON.stringify(userList));
  }, [userList]);

  const handleMessageChange = (name, message) => {
    setMessages(prev => ({ ...prev, [name]: message }));
  };

  const handleSend = (name) => {
    if (!messages[name] || messages[name].trim() === '') return;

    notifyAdmin(`ðŸ’¬ Message to ${name}: "${messages[name]}"`);
    setMessages(prev => ({ ...prev, [name]: '' }));
  };

  const handleEdit = (index) => {
    setEditingIndex(index);
    setEditedName(userList[index].name);
  };

  const handleSaveEdit = (index) => {
    const updated = [...userList];
    updated[index].name = editedName.trim();
    setEmployeeList(updated);
    setEditingIndex(null);
  };

  const handleAddEmployee = () => {
    if (newEmployee) {
      setEmployeeList(prev => [...prev, newEmployee]);
      setNewEmployee(null);
    }
  };

  return (
    <div>
      <h2>ðŸ‘¥ Employee Directory</h2>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Add new employee"
          value={newEmployee?.name}
          onChange={(e) => setNewEmployee({
            name: e.target.value, ...newEmployee
          })
          }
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
        {userList.map((user, index) => (
          <li key={index} style={{ marginBottom: '16px' }}>
            {editingIndex === index ? (
              <>
                <text>{user.name}</text>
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
                <strong>{user.name}</strong>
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
                value={messages[newEmployee?.name] || ''}
                onChange={(e) => handleMessageChange(user.name, e.target.value)}
              />
              <button
                onClick={() => handleSend(user.name)}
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

