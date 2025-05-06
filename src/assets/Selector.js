import { Colors } from "./constants/Colors";
import React from 'react';

export function Selector(props) {
    const finalStyle = {
        ...props.style,
        fontSize: 20,
        color: props.selected ? Colors.White : Colors.Black,
        fontWeight: props.selected ? "bold" : undefined,
        backgroundColor: props.selected ? Colors.Orange : undefined,
    }

    return (
        <button disabled={props.disabled} style={finalStyle} onClick={props.onClick}>{props.title}</button>
    );
}