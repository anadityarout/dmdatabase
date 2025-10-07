// @ts-nocheck
import React from "react";
import { Colors } from "./constants/Colors";
import { Container } from "./Container";
import { TextView } from "./TextView";

export const Modal = (props) => {
    const [input, setInput] = React.useState()

    if (!props.isShowing) {
        return null;
    }

    const inputField = () => {
        if (props.placeholder == null || props.placeholder == undefined) {
            return null;
        }
        
        const handleChange = (e) => {
            setInput(e.target.value);
        };

        return (
            <input
                disabled={props.isDisabled === true}
                placeholder={props.placeholder}
                style={{ fontWeight: "normal", fontSize: 16 }}
                type="text" name={"ID"} value={input}
                onChange={handleChange} />
        );
    }
    const buttons = () => {
        if (props.onCancel == null || props.onCancel == undefined) {
            return null
        }

        return (
            <Container style={{ padding: 10, backgroundColor: Colors.Orange, justifyContent: "end" }}>
                <button onClick={props.onCancel}>{props.cancelLabel || "CANCEL"}</button>
                <div style={{ margin: 5 }} />
                <button onClick={() => { props.onConfirm(input) }}>{props.confirmLabel || "DELETE"}</button>
            </Container>
        );
    }
    return (
        <div
            style={{
                position: 'absolute',
                width: "100%",
                height: "100%",
                backgroundColor: 'rgba(0, 0, 0, 0.6)',
                color: 'white',
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
            }}
        >
            <Container style={{ padding: 10, backgroundColor: Colors.Orange, width: "20%" }} gap={10} direction="column">
                <TextView text={props.title || "Modal Title"} style={{ fontSize: 24 }} />
                {props.message && <TextView text={props.message || "Are you sure?"} style={{ fontSize: 18 }} />}
                {inputField()}
                {buttons()}
            </Container>
        </div>
    );
}

export default React.forwardRef(Modal)

