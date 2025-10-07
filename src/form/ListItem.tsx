// @ts-nocheck
import * as React from "react"
import { Colors } from "../assets/constants/Colors";
import { Icons } from "../assets/constants/Icons";
import { Container } from "../assets/Container";
import { IconButton } from "../assets/IconButton";
import { Selector } from "../assets/Selector";
import { TextView } from "../assets/TextView";

export function ListItem(props) {
    if (props.hide) {
        return null;
    }

    return (
        <Container style={{ marginBottom: 8 }} direction={'column'}>
            <Container>
                <Selector
                    selected={props.selected}
                    style={{ width: "100%" }}
                    title={props.id}
                    disabled={props.disabled}
                    onClick={props.onClick} />
            </Container>
            <Container style={{ marginBottom: 8 }}>
                <img src={props.icon} alt="" style={{ padding: 2, alignSelf: "center", height: 32, borderRadius: '50%', display: 'inline-block' }} />
                <TextView text={props.currentUser} />
                <TextView style={{ width: '100%', justifyContent: 'right' }} text={convertMillis(props.updatedAt)} />
            </Container>
        </Container>
    );
}

export function convertMillis(millis, finalTime = Date.now()) {
    if (millis == null || millis == undefined || millis == 0) {
        return ''
    }

    const seconds = ((finalTime - millis) / 1000);
    if (seconds < 60) {
        return `${parseInt(seconds)} s`
    }
    const minutes = seconds / 60;
    if (minutes < 60) {
        return `${parseInt(minutes)} m`;
    }

    const hours = minutes / 60;
    if (hours < 24) {
        return `${parseInt(hours)} h`;
    }

    const days = hours / 24;
    return `${parseInt(days)} d`;
}

