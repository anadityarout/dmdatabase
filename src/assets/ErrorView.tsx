// @ts-nocheck
import { Colors } from "./constants/Colors";

export function ErrorView(props) {
    if (props.message == null) {
        return null;
    }

    return (
        <p style={{ backgroundColor: "white", borderRadius: 4, padding: 16, fontSize: 18, alignContent: "center", marginTop: 16, color: Colors.Error }}>{props.message}</p>
    )
}

