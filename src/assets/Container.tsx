// @ts-nocheck
import React from "react";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    hide?: boolean;
    setHeight?: (height: number) => void;
    setWidth?: (width: number) => void;
    direction?: React.CSSProperties["flexDirection"];
    gap?: React.CSSProperties["gap"];
    keyValue?: string;
    backgroundColor?: string;
}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(function Container(
    { hide, setHeight, setWidth, direction, gap, style, children, ...rest },
    forwardedRef
) {
    const localRef = React.useRef<HTMLDivElement | null>(null);

    const mergedRef = React.useCallback(
        (node: HTMLDivElement | null) => {
            localRef.current = node;

            if (typeof forwardedRef === "function") {
                forwardedRef(node);
            } else if (forwardedRef) {
                forwardedRef.current = node;
            }
        },
        [forwardedRef]
    );

    React.useEffect(() => {
        const element = localRef.current;

        if ((element?.clientHeight ?? 0) > 0) {
            setHeight?.(element.clientHeight);
            setWidth?.(element.clientWidth);
        }
    }, [children, direction, gap, hide, setHeight, setWidth, style]);

    if (hide === true) {
        return null;
    }

    const finalStyle: React.CSSProperties = {
        ...style,
        display: "flex",
        flexDirection: direction,
        gap,
    };

    return (
        <div ref={mergedRef} style={finalStyle} {...rest}>
            {children}
        </div>
    );
});

export default Container;
