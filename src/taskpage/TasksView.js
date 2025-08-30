import { Container } from "../assets/Container"
import Dashboard from "../../src/software/Dashboard";

export const TasksView = (props) => {
    return (
        <Container>
            <button>Start Task</button>
            <Dashboard workspaces={[]}/>
        </Container>
    )
}