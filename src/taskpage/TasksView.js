import { Container } from "../assets/Container"
import Dashboard from "../components/Dashboard/Dashboard";

export const TasksView = (props) => {
    return (
        <Container>
            <button>Start Task</button>
            <Dashboard workspaces={[]}/>
        </Container>
    )
}