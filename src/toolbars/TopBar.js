import React, { useContext } from 'react';
import { LogoutUser } from '../network/User';
import { getValueFromStorage, setValueInStorage, StorageKeys } from '../storage/StorageUtils';
import { Colors } from "../assets/constants/Colors";
import { Container } from '../assets/Container';
import { StyleSheet } from '@react-pdf/renderer';
import { Context } from '../Context';

const style = StyleSheet.create({
    parent: {
        paddingRight: 12,
        paddingLeft: 12,
        paddingTop: 4,
        paddingBottom: 4,
        borderRadius: 8,
        height: "100%",
        alignItems: "center",
        justifyContent: "space-between",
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
    const context = useContext(Context)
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
            <button style={{ padding: 4, fontSize: 16, visibility: localStorage.getItem("isLoggedIn") === "true" }} onClick={() => {
                context.setPage(context.page === "Fixtures" ? "Tasks" : "Fixtures")
            }}>
                {context.page === "Fixtures" ? "Tasks" : "Fixtures"}
            </button>
            <button style={{ padding: 4, fontSize: 16, visibility: localStorage.getItem("isLoggedIn") === "true" }} onClick={() => {
                context.setPage("Test page")
            }}>Test page</button>

             <button style={{ padding: 4, fontSize: 16, visibility: localStorage.getItem("isLoggedIn") === "true" }} onClick={() => {
                context.setPage("software")
            }}>software</button>
            <button style={{ padding: 4, fontSize: 16, visibility: localStorage.getItem("isLoggedIn") === "true" }} onClick={() => {
                context.setPage("Preview")
            }}>Preview PDF</button>
            <button
                hidden
                style={{ padding: 4, fontSize: 16, visibility: localStorage.getItem("isLoggedIn") === "true", width: "4rem" }}
                onClick={() => { context.setEditing(true); }}
            >
                {context.editing === false ? "Edit" : "Save"}
            </button>
            <button style={{ padding: 4, fontSize: 16, visibility: localStorage.getItem("isLoggedIn") === "true" }} onClick={() => { logout(); }}>
                {"Logout" + " v3"}
            </button>

        </Container>
    );
}
