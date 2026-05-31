// @ts-nocheck
import React, { useContext } from 'react';
import { LogoutUser } from '../network/User';
import { getValueFromStorage, setValueInStorage, StorageKeys } from '../storage/StorageUtils';
import { Colors } from "../assets/constants/Colors";
import { Container } from '../assets/Container';
import { StyleSheet } from '@react-pdf/renderer';
import { Context } from '../Context';
import { APP_VERSION } from '../version';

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
    const isLoggedIn = props?.isLoggedIn ?? (
        getValueFromStorage(StorageKeys.token, null) !== null &&
        getValueFromStorage(StorageKeys.userId, null) !== null
    );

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
            <button style={{ padding: 4, fontSize: 16, visibility: isLoggedIn ? "visible" : "hidden" }} onClick={() => {
                context.setPage("control schedule")
            }}>Control schedule</button>
            <button style={{ padding: 4, fontSize: 16, visibility: isLoggedIn ? "visible" : "hidden" }} onClick={() => {
                context.setPage("Test page")
            }}>Spec Sheet</button>
            <button style={{ padding: 4, fontSize: 16, visibility: isLoggedIn ? "visible" : "hidden" }} onClick={() => {
                context.setPage("Preview")
            }}>Generate PDF</button>
<button
    hidden
    style={{
        padding: 4,
        fontSize: 16,
        visibility: "hidden",
        width: 0,
        paddingLeft: 0,
        paddingRight: 0,
        border: "none"
    }}
    onClick={() => {
        context.setPage("software")
    }}
>
    software
</button>
            <button style={{ padding: 4, fontSize: 16, visibility: isLoggedIn ? "visible" : "hidden" }} onClick={() => {
                context.setPage("Proposal")
            }}>Proposal</button>
             <button style={{ padding: 4, fontSize: 16, visibility: isLoggedIn ? "visible" : "hidden" }} onClick={() => {
                context.setPage("Admin Dashboard")
            }}>Admin Dashboard</button>
            <button
                hidden
                style={{ padding: 4, fontSize: 16, visibility: isLoggedIn ? "visible" : "hidden", width: "4rem" }}
                onClick={() => { context.setEditing(true); }}
            >
                {context.editing === false ? "Edit" : "Save"}
            </button>
            <div style={{ display: isLoggedIn ? "flex" : "none", alignItems: "center", gap: 8 }}>
                <button style={{ padding: 4, fontSize: 16 }} onClick={() => { context.setPage("Diffuser"); }}>
                    Diffuser
                </button>
                <button style={{ padding: 4, fontSize: 16 }} onClick={() => { logout(); }}>
                    Logout
                </button>
                <span style={{ padding: "4px 8px", fontSize: 12, backgroundColor: Colors.Bubble, color: Colors.White, borderRadius: 8 }}>
                    {APP_VERSION}
                </span>
            </div>

        </Container>
    );
}

