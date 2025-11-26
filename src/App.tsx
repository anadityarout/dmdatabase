// @ts-nocheck
import './App.css';
import { Context } from './Context';
import { Modal } from './assets/Modal';
import React, { useEffect } from 'react';
import { LoggedOutView } from './loggedout/LoggedOutView';
import { LeftBarView } from './toolbars/LeftBar';
import { TopBarView } from './toolbars/TopBar';
import { MainContainerView } from './loggedin/MainContainer';
import { getValueFromStorage, setValueInStorage, StorageKeys } from './storage/StorageUtils';
import { Container } from './assets/Container';
import { Colors } from './assets/constants/Colors';

function App() {
  const [position, setPosition] = React.useState({ x: 0, y: 0 })
  const context = React.useContext(Context)
  const [isLoggedIn, setIsLoggedIn] = React.useState(
    getValueFromStorage(StorageKeys.token, null) != null &&
    getValueFromStorage(StorageKeys.userId, null) != null
  );
  const containerRef = React.useRef();
  const [height, setHeight] = React.useState(0);
  const [view, setView] = React.useState("fixtures");

  const login = (token, user, admin) => {
    setValueInStorage(StorageKeys.token, token);
    setValueInStorage(StorageKeys.userId, user);
    setValueInStorage(StorageKeys.admin, admin);
    setIsLoggedIn(true);
  };

  const onMouseMove = (event) => {
    //setPosition({ x: event.clientX, y: event.clientY })
  }

  return (
    <Container onMouseMove={onMouseMove} direction="column" className="App" ref={containerRef} style={{ backgroundColor: Colors.Home, height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ marginTop: 16, marginBottom: 8, marginLeft: 16, marginRight: 16 }}>
        <TopBarView isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} setHeight={setHeight} />
      </div>
      <div style={{ height: "100%", display: "flex", flexDirection: "row", margin: 16 }}>
        {/* <div style={{ width: "10%" }}><LeftBarView setIsLoggedIn={setIsLoggedIn} setView={setView} view={view} /></div> */}
        <div style={{ height: '100%', width: "100%" }}>
          {
            isLoggedIn ?
              <MainContainerView currentView={view} height={height} /> :
              <LoggedOutView setLoggedIn={login} />
          }
        </div>
      </div>
      {context.dragging && <div
        style={{
          left: position.x,
          top: position.y,
          position: 'absolute',
        }}
      >
        {context.dragging.component}
      </div>}

      <Modal
        title={context.modal?.title}
        message={context.modal?.message}
        onCancel={context.modal?.onCancel}
        onConfirm={context.modal?.onConfirm}
        confirmLabel={context.modal?.confirmLabel}
        cancelLabel={context.modal?.cancelLabel}
        placeholder={context.modal?.placeholder}
        isShowing={context.modal !== null && context.modal !== undefined} />
    </Container>
  );
}

export default App;


