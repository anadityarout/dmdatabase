import React from "react";

export function Container(props) {
    const ref = React.useRef();

    React.useEffect(() => {
        if (ref.current?.clientHeight > 0) {
            props.setHeight?.(ref.current?.clientHeight ?? 0);
            props.setWidth?.(ref.current?.clientWidth ?? 0);
        }
    }, [ref.current?.clientHeight])

    if (props.hide === true) {
        return null;
    }

    const finalStyle = {
        ...props.style,
        display: "flex",
        flexDirection: props.direction,
        gap: props.gap
    };

    return (
        <div
            onDragEnter={props.handleDragStart}
            onDragExit={props.handleDragStop}
            ref={ref}
            style={finalStyle}
            className={props.className}>
            {props.children}
        </div>
    )
}

export default React.forwardRef(Container)