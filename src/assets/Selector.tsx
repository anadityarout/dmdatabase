// @ts-nocheck
import { Colors } from "./constants/Colors";
import React from 'react';

export function Selector(props) {
    const finalStyle = {
        ...props.style,
        fontSize: 18,
        color: props.selected ? Colors.White : Colors.Black,
        backgroundColor: props.selected ? Colors.Orange : undefined,
    }

    return (
        <button disabled={props.disabled} style={finalStyle} onClick={props.onClick}>{props.title}</button>
    );
}

