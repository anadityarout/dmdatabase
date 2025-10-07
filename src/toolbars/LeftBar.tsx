// @ts-nocheck
import React from 'react';
import { Selector } from '../assets/Selector';

export const LeftBarView = (props) => {
    return (
        <div style={{ display: "flex", height: "100%" }}>
            <div style={{ backgroundColor: "#455A64", display: "flex", flexDirection: "column", width: "100%", height: "100%", alignItems: "center" }}>
                <div style={{ height: 8 }} />
                <Selector selected={props.view === "fixtures"} style={{ fontSize: 20, width: "70%" }} onClick={() => { props.setView("fixtures"); }} title={'Fixtures'} />
                {/* <div style={{ height: 8, }} />
                <Selector selected={props.view === "users"} style={{ fontSize: 20, width: "70%" }} onClick={() => { props.setView("users"); }} title={'Users'} /> */}
            </div>
            <div style={{ width: 5, backgroundColor: "black" }}></div>
        </div>
    );
}

