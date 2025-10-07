// @ts-nocheck
import { Colors } from "./constants/Colors"

export const Divider = ({vertical, marginTop, marginBottom}) => {
    return (
        <div style={{
            marginTop: vertical == true ? 0 : marginTop,
            marginBottom: vertical == true ? 0 : marginBottom,
            marginLeft: vertical !== true ? 0 : 0,
            marginRight: vertical !== true ? 0 : 0,
            height: vertical == true ? "100%" : 2, 
            width: vertical == true ? 2 : "100%", 
            backgroundColor: Colors.Orange
        }}/>
    )
}

