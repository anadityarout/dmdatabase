import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { Context } from './Context';

export const ContextProvider = ({ children }) => {
  const [modal, setModal] = React.useState()
  const [page, setPage] = React.useState("fixtures")
  const [dragging, setDragging] = React.useState()
  const [currentState, setCurrentState] = React.useState()
  const [editing, setEditing] = React.useState(false);
  const [saveToCloud, setSaveToCloud] = React.useState();

  return (
    <Context.Provider value={{
      modal, setModal,
      page, setPage,
      dragging, setDragging,
      currentState, setCurrentState,
      editing, setEditing,
      saveToCloud, setSaveToCloud
    }}>
      {children}
    </Context.Provider>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(

  <React.StrictMode>
    <ContextProvider>
      <App />
    </ContextProvider>
  </React.StrictMode>

);
