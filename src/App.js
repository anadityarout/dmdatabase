import './App.css';
import React, { useEffect } from 'react';
import { LoggedOutView } from './loggedout/LoggedOutView';
import { LeftBarView } from './toolbars/LeftBar';
import { TopBarView } from './toolbars/TopBar';
import { MainContainerView } from './loggedin/MainContainer';
import { getValueFromStorage, setValueInStorage, StorageKeys } from './storage/StorageUtils';
import { Container } from './assets/Container';
import { Colors } from './assets/constants/Colors';

function App() {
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

  return (
    <Container direction="column" className="App" ref={containerRef} style={{ backgroundColor: Colors.Home, height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ marginTop: 16, marginBottom: 8, marginLeft: 16, marginRight: 16 }}><TopBarView setIsLoggedIn={setIsLoggedIn} setHeight={setHeight} /></div>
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
      <div style={{ height: 2 }} />
    </Container>
  );
}

export default App;
