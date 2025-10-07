// @ts-nocheck
import React, { useState } from 'react';
import { Icons } from './constants/Icons';

const styles = {
  accordion: {
    border: '1px solid #ccc',
    backgroundColor: "#ffffff88"
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px',
    backgroundColor: '#f1f1f1',
    cursor: 'pointer',
  },
  title: {
    margin: 0,
    userSelect: "none"
  },
  icon: {
    fontSize: '18px',
    userSelect: "none"
  },
  content: {
    marginTop: 8,
    marginBottom: 8
  },
};

const Accordion = ({ title, children, isOpen, setIsOpen, subtitle }) => {
  const toggleAccordion = () => {
    setIsOpen(title === isOpen ? null : title);
  };

  return (
    <div style={styles.accordion}>
      <div onClick={toggleAccordion} style={styles.header}>
        <h3 style={styles.title}>{title + (subtitle ? " (" + subtitle + ")" : '')}</h3>
        <img style={styles.icon} src={title === isOpen ? Icons.caretUp : Icons.caretDown} />
      </div>
      {title === isOpen && <div style={styles.content}>{children}</div>}
    </div>
  );
};

export default Accordion;

