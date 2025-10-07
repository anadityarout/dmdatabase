// @ts-nocheck
import React, { useState } from 'react';

const SearchBar = ({ data, onSearch }) => {
  const [query, setQuery] = useState('');

  // Safely convert any value to lowercase
  const safeLower = (str) => (typeof str === 'string' ? str.toLowerCase() : '');

  const handleSearch = (e) => {
    const value = e.target.value;
    const valueLower = value.toLowerCase();
    setQuery(value);

    const filtered = data.filter(project => {
      // Project level fields
      const projectTitle = safeLower(project.title);
      const description = safeLower(project.description);
      const status = safeLower(project.status);

      const projectDirectors = Array.isArray(project.projectDirector)
        ? project.projectDirector.map(safeLower)
        : [safeLower(project.projectDirector)];

      // Date/Time fields
      const rawDate = new Date(project.projectDate);
      const formattedDate = isNaN(rawDate.getTime()) ? '' : rawDate.toLocaleDateString().toLowerCase();
      const formattedTime = isNaN(rawDate.getTime()) ? '' : rawDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }).toLowerCase();
      const formattedDay = isNaN(rawDate.getTime()) ? '' : rawDate.toLocaleDateString(undefined, { weekday: 'long' }).toLowerCase();

      const projectMatch =
        projectTitle.includes(valueLower) ||
        description.includes(valueLower) ||
        status.includes(valueLower) ||
        projectDirectors.some(d => d.includes(valueLower)) ||
        formattedDate.includes(valueLower) ||
        formattedTime.includes(valueLower) ||
        formattedDay.includes(valueLower);

      // Task-level match
      const taskMatch = (project.tasks || []).some(task => {
        const taskTitle = safeLower(task.title);
        const taskStatus = safeLower(task.status);
        const taskEmployees = (task.assignedTo || []).map(safeLower);

        return (
          taskTitle.includes(valueLower) ||
          taskStatus.includes(valueLower) ||
          taskEmployees.some(e => e.includes(valueLower))
        );
      });

      return projectMatch || taskMatch;
    });

    onSearch(filtered);
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <input
        type="text"
        value={query}
        onChange={handleSearch}
        
        style={{
          width: '100%',
          padding: '10px',
          fontSize: '16px',
          borderRadius: '6px',
          border: '1px solid #ccc',
        }}
      />
    </div>
  );
};

export default SearchBar;

