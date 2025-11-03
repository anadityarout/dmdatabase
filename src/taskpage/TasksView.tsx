// @ts-nocheck
import { Container } from "../assets/Container"
import Dashboard from "../../src/software/Dashboard";
import React from "react";
import App from "../software/App";

export const TasksView = (props) => {
    const [projects, setProjects] = React.useState()
    return (
        <Container style={{backgroundColor: "grey", height: "100%"}}>
            <App />
        </Container>
    )
}
