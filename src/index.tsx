// @ts-nocheck
import React, { useMemo } from 'react';
import type { PropsWithChildren } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { Context } from './Context';
import type { AppContextValue, DragState, ModalState } from './Context';

export const ContextProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const [modal, setModal] = React.useState<ModalState | undefined>(undefined);
  const [page, setPage] = React.useState<string>('fixtures');
  const [dragging, setDragging] = React.useState<DragState | undefined>(undefined);
  const [currentState, setCurrentState] = React.useState<unknown>(undefined);
  const [editing, setEditing] = React.useState<boolean>(false);
  const [saveToCloud, setSaveToCloud] = React.useState<(() => void) | undefined>(undefined);

  const value: AppContextValue = useMemo(
    () => ({
      modal,
      setModal,
      page,
      setPage,
      dragging,
      setDragging,
      currentState,
      setCurrentState,
      editing,
      setEditing,
      saveToCloud,
      setSaveToCloud,
    }),
    [
      modal,
      page,
      dragging,
      currentState,
      editing,
      saveToCloud,
    ],
  );

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const rootElement = document.getElementById('root') as HTMLElement;
const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <ContextProvider>
      <App />
    </ContextProvider>
  </React.StrictMode>,
);

