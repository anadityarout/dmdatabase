import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { Context } from './Context';

export const ContextProvider = ({ children }) => {
  const [modal, setModal] = React.useState()
  const [page, setPage] = React.useState("fixtures")

  return (
    <Context.Provider value={{ modal, setModal, page, setPage }}>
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
