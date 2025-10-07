// @ts-nocheck
import { Container } from "./Container";

export function IconButton(props) {
    if (props.hide === true) {
        return null;
    }

    const finalStyles = {
        alignSelf: "center",
        ...props.style
    };

    return (
        <button
                disabled={props.disabled}
                style={finalStyles}
                title={props.hint}
                tooltip={props.hint}
                onClick={props.onClick}>
                <img style={{ width: props.override ? undefined : 32, height: props.override ? undefined : 32, verticalAlign: "middle" }} src={props.icon} />
                {props.label && <text>{props.label}</text>}
            </button>

    );
}

