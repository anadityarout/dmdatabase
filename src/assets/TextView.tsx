// @ts-nocheck
import React from "react";

export function TextView(props) {
    const finalStyle = {
        display: "flex",
        alignItems: "center",
        justifyContent: 'center',
        ...props.style,
    };

    return (
        <div style={finalStyle}>
            {props.text}
        </div>
    )
}

export default React.forwardRef(TextView)

