// @ts-nocheck
import React, { useState, useEffect } from 'react';
import './NoticeBoard.css';

const projectDirectorsList = [
  "Harmeet Singh Issar", "Bharti Chhabra", "Dinesh Gupta", "Nivedita Sehrawat",
  "Ajay Sharma", "Prachi Laud", "Sunil Gussain", "Ranjeet Kaur"
];

// Static employee list â€” replace with dynamic list if needed
const employeeList = [
 "Bharti Chhabra", "Harmeet Singh Issar", "Nivedita Sehrawat", "Prachi Laud", "Shalabh Agarwal", "Ajay Sharma", "Dinesh Kumar Gupta", "Sunil Singh Gusain", "Rajneet Kaur",
  "Suresh Chandra", "Hema Singh", "Astha Rai", "Shubham Badola", "Sapna Rodiyal",
  "Harshita Upadhaya", "Zanul Zafer", "Ravi Kapoor", "Gaurav Kumar", "Karan Rathor",
  "Sonali Panwar", "Ajay Kamboj", "Rahul Kumar", "Vivek Pandey", "Anaditya Rout","Arkapravo De"
];

const profileImages = {
  "Harmeet Singh Issar":   "https://mighty.tools/mockmind-api/content/human/79.jpg",
  "Bharti Chhabra": "https://mighty.tools/mockmind-api/content/human/97.jpg",
  "Dinesh Gupta": "https://mighty.tools/mockmind-api/content/human/91.jpg",
  "Nivedita Sehrawat": "https://mighty.tools/mockmind-api/content/human/125.jpg", 
  "Ajay Sharma": "https://mighty.tools/mockmind-api/content/human/104.jpg", 
  "Prachi Laud": "https://mighty.tools/mockmind-api/content/human/129.jpg",
  "Sunil Gussain": "https://mighty.tools/mockmind-api/content/human/96.jpg",
  "Ranjeet Kaur": "https://mighty.tools/mockmind-api/content/human/87.jpg"
};

const getProfileImage = (name) => {
  return profileImages[name] || null;
};

const getInitials = (name) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

const getFormattedDay = (timestamp) => {
  const date = new Date(timestamp);
  return date.toLocaleString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

const NoticeBoard = ({ currentUserRole, currentUserName }) => {
  const [messages, setMessages] = useState([]);
  const [selectedDirector, setSelectedDirector] = useState('');
  const [recipient, setRecipient] = useState('');
  const [message, setMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('noticeMessages');
    if (saved) setMessages(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('noticeMessages', JSON.stringify(messages));
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message || !recipient || !selectedDirector) return;

    const timestamp = new Date().toISOString();
    const newMessage = {
      sender: selectedDirector,
      role: 'Project Director',
      recipient,
      content: message,
      timestamp
    };

    setMessages([newMessage, ...messages]);
    setMessage('');
    setRecipient('');
  };

  const handleDelete = (index) => {
    const updated = [...messages];
    updated.splice(index, 1);
    setMessages(updated);
  };

  const visibleMessages = messages.filter(msg =>
    currentUserRole === 'director' ||
    msg.recipient === currentUserName ||
    msg.recipient === 'All Employees'
  );

  const filteredMessages = (currentUserRole === 'director' ? messages : visibleMessages).filter(msg =>
    msg.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
    msg.recipient.toLowerCase().includes(searchQuery.toLowerCase()) ||
    msg.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="notice-board">
      <h2>ðŸ“‹ Notice Board</h2>

      {currentUserRole === 'director' && (
        <form onSubmit={handleSubmit} className="notice-form">
          <label>Project Director Name:</label>
          <select
            value={selectedDirector}
            onChange={(e) => setSelectedDirector(e.target.value)}
            required
          >
            <option value="">Select Director</option>
            {projectDirectorsList.map((dir, index) => (
              <option key={index} value={dir}>{dir}</option>
            ))}
          </select>

          <label>Send To:</label>
          <select
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            required
          >
            <option value="">Select Recipient</option>
            <option value="All Employees">All Employees</option>
            {employeeList.map((emp, i) => (
              <option key={i} value={emp}>{emp}</option>
            ))}
          </select>

          <label>Message:</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter your message"
            rows="3"
            required
          />

          <button type="submit">Send Message</button>
        </form>
      )}

      <div className="notice-layout">
        <div className="message-table" style={{ flex: 1 }}>
          <h3>ðŸ“‘ Message Table ({filteredMessages.length} message{filteredMessages.length !== 1 ? 's' : ''})</h3>

          <input
            type="text"
            placeholder="ðŸ” Search messages..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />

          {filteredMessages.length === 0 ? (
            <p>No results found.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Sender</th>
                  <th>Recipient</th>
                  <th>Message</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredMessages.map((msg, idx) => {
                  const imgSrc = getProfileImage(msg.sender);
                  return (
                    <tr key={idx}>
                      <td>{idx + 1}</td>
                      <td>
                        <div className="table-avatar">
                          {imgSrc ? (
                            <img src={imgSrc} title={msg.sender} alt={msg.sender} className="avatar small" />
                          ) : (
                            <span className="avatar small" title={msg.sender}>{getInitials(msg.sender)}</span>
                          )}
                          {msg.sender}
                        </div>
                      </td>
                      <td>{msg.recipient}</td>
                      <td>{msg.content}</td>
                      <td>{getFormattedDay(msg.timestamp)}</td>
                      <td>
                        <button className="delete-btn" onClick={() => handleDelete(messages.indexOf(msg))}>Delete</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default NoticeBoard;

