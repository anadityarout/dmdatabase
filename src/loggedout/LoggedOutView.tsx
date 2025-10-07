// @ts-nocheck
import React from 'react';

import { RegisterView } from "./RegisterView";
import { LoginView } from './LoginView';

export const LoggedOutView = (props) => {
    const [userId, setUserId] = React.useState(null);
    const [token, setToken] = React.useState();

    return (
        <div style={{ width: "50%" }}>
            <div style={{ border: "solid" }}>
                {
                    userId === null ?
                        <LoginView
                            setNewUser={(token, userId, newUser, admin) => {
                                if (newUser) {
                                    setUserId(userId);
                                    setToken(token)
                                } else {
                                    props.setLoggedIn(token, userId, admin);
                                }
                            }} /> :
                        <RegisterView userId={userId} backPressed={() => { setUserId(null); }} />}

            </div>
        </div>
    );
}

