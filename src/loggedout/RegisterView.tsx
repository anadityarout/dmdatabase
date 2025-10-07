// @ts-nocheck

export const RegisterView = (props) => {
    return (
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", padding: 48}}>
            <text style={{fontSize: 20}}>Hello {props.userId}</text>
            <text style={{fontSize: 20}}>Wait until you're account is activated.</text>
            <button onClick={() => { props.backPressed() }} style={{width: "20%", marginTop: 48, fontSize: 20}}>Go Back</button>
        </div>
    );
}

