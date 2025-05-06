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
            onClick={props.onClick}>
            <Container style={{alignItems: "center", fontSize: 20}} gap={8}>
                <img style={{ width: props.override ? undefined: 32, height: props.override ? undefined: 32, verticalAlign: "middle" }} src={props.icon} />
                {props.label && <text>{props.label}</text>}
            </Container>
        </button>
    );
}