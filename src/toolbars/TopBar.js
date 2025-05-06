import React from 'react';
import { LogoutUser } from '../network/User';
import { getValueFromStorage, setValueInStorage, StorageKeys } from '../storage/StorageUtils';
import { Colors } from "../assets/constants/Colors";
import { Container } from '../assets/Container';
import { StyleSheet } from '@react-pdf/renderer';

const style = StyleSheet.create({
    parent: {
        paddingRight: 12,
        paddingLeft: 12,
        paddingTop: 4,
        paddingBottom: 4,
        borderRadius: 8,
        height: "100%",
        alignItems: "center",
        justifyContent: "flex-end",
        backgroundColor: Colors.TopToolbar
    },
    bubble: {
        paddingBottom: 4,
        borderRadius: 32,
        paddingLeft: 16,
        paddingRight: 16,
        backgroundColor: Colors.Bubble,
        color: Colors.White,
        fontSize: 20
    }
});

export const TopBarView = (props) => {
    const toolbarRef = React.useRef();

    React.useEffect(() => {
        props.setHeight(toolbarRef.current?.clientHeight ?? 0);
    }, [toolbarRef.current])

    const logout = () => {
        LogoutUser(localStorage.getItem("userId"), localStorage.getItem("token"))
            .finally(result => {
                setValueInStorage(StorageKeys.userId, null);
                setValueInStorage(StorageKeys.token, null);
                props.setIsLoggedIn(false);
            });
    };

    return (
        <Container ref={toolbarRef} style={style.parent}>
            <Container style={{ width: "80%" }}>
                {/* <text style={style.bubble}>{getValueFromStorage(StorageKeys.userId, "lol")}</text> */}
            </Container>
            <button style={{ padding: 4, fontSize: 16, visibility: localStorage.getItem("isLoggedIn") === "true" }} onClick={() => { logout(); }}>
                {"Logout" + " v3"}
            </button>
        </Container>
    );
}
