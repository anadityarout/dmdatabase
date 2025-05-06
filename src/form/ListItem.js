import * as React from "react"
import { Colors } from "../assets/constants/Colors";
import { Container } from "../assets/Container";
import { Selector } from "../assets/Selector";

export function ListItem(props) {
    if (props.hide) {
        return null;
    }

    return (
        <Container style={{marginBottom: 8}}>
            <Selector
                selected={props.selected}
                style={{ width: "100%" }}
                title={props.id}
                disabled={props.disabled}
                onClick={props.onClick} />
            <img src={props.icon} style={{ padding: 2, alignSelf: "center", height: 32, borderRadius: '50%', display: 'inline-block' }} />
        </Container>
    );
}