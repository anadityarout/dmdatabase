import { StyleSheet } from "@react-pdf/renderer";
import React from "react";
import Draggable from "react-draggable";
import { Icons } from "../assets/constants/Icons";
import { Container } from "../assets/Container"
import Dashboard from "../assets/Dashboard";
import { IconButton } from "../assets/IconButton";
import { Context } from "../Context";

const styles = StyleSheet.create({
    memberTime: {
        width: 96,
        margin: 8
    },
    taskTime: {
        width: 128,
        margin: 8
    },
});

export const WorkHours = ["1 hr", "2 hr", "3 hr", "4 hr", "5 hr", "6 hr", "7 hr", "8 hr", "9 hr"]
export const Users = ["user 1", "user 2", "user 3", "user 4", "user 5"]

export const TestView = (props) => {
    const [selected, setSelected] = React.useState()
    const [projects, setProjets] = React.useState({
        "project1": {},
        "project2": {},
        "project3": {},
        "project4": {},
        "project5": {},
    });

    const setMembers = (members, project) => {
        projects[project].members = members;
        setProjets({ ...projects })
    }

    const getHoursAssigned = (user) => {
        let hoursAssigned = 0;
        Object.keys(projects).forEach(project => {
            Object.keys(projects[project].members ?? []).forEach(member => {
                if (user == member) {
                    hoursAssigned = hoursAssigned + projects[project].members[member].hoursAssigned
                }
            })
        })

        return hoursAssigned
    }

    const availableUsers = Users.filter(user => getHoursAssigned(user) < WorkHours.length);

    return (
        <Container direction="column" gap={16}>
            <Container direction="column" gap={8}>
                {Users.map(user => { return <TeamMemberView name={user} setSelected={setSelected} hoursAssigned={getHoursAssigned(user)} /> })}
            </Container>

            <Container>
                {Object.keys(projects).map(project => {
                    return <ProjectView
                        projectName={project}
                        selected={selected}
                        allUsers={availableUsers}
                        getHoursAssigned={getHoursAssigned}
                        members={projects[project].members ?? {}}
                        setMembers={setMembers} />
                })}
            </Container>
        </Container>
    )
}

export const ProjectView = (props) => {
    const [adding, setAdding] = React.useState(false)
    const members = props.members;
    const setMembers = props.setMembers;
    const availableUsers = props
        .allUsers
        .filter(user => members[user] == null)
        .map(user => { return { userId: user, hoursAssigned: props.getHoursAssigned(user) }; })

    const onMouseMove = (event) => {
        event.preventDefault();
    }

    console.log("XXXX mem" + JSON.stringify(members) + " " + props.projectName)
    return (
        <Container onMouseMove={onMouseMove} style={{ backgroundColor: "grey", margin: 2, padding: 8 }} direction={"column"} gap={8}>
            <text style={{ marginBottom: 8 }}>{props.projectName}</text>
            {Object.keys(members).map(member => {
                return <EditTaskView
                    getHoursAssigned={props.getHoursAssigned}
                    projectName={props.projectName}
                    assignee={members[member]}
                    added={true}
                    onAdded={member => { }}
                    onCancel={() => { }} />
            })}
            {adding && <EditTaskView
                projectName={props.projectName}
                availableUsers={availableUsers}
                onAdded={(newMember, hours) => {
                    members[newMember] = {
                        taskId: "task-" + Object.keys(members).length,
                        userId: newMember,
                        hoursAssigned: (hours + 1)
                    };
                    setMembers({ ...members }, props.projectName)

                    setAdding(false)
                }}
                onCancel={() => {
                    setAdding(false)
                }} />}
            {!adding && <button onClick={() => { setAdding(true) }}>Add member</button>}
            <button style={{ marginTop: 16 }} onClick={() => { setMembers([...members, props.allUsers[0]]) }}>Save</button>
        </Container>
    );
}

export const EditTaskView = (props) => {
    const assignee = props.assignee ?? props.availableUsers[0]
    const [memberName, setMemberName] = React.useState(assignee.userId)
    const [hours, setHours] = React.useState(WorkHours[assignee.hoursAssigned - 1])

    console.log("XXXX " + props.projectName + " " + assignee?.hoursAssigned + " "  + assignee.hoursAssigned)

    return (
        <Container gap={8}>
            <select name="member" id="member-select" value={memberName} onChange={event => { setMemberName(event.target.value) }}>
                {(props.availableUsers ?? [assignee]).map(item => {
                    return (
                        <option name={item.userId} value={item.userId}>{item.userId}</option>
                    );
                })}
            </select>
            <select name="hours" id="hours-select" value={hours} onChange={event => { setHours(event.target.value) }}>
                {(WorkHours.slice(props.added && props.assignee?.hoursAssigned !== 0 ? 0 : assignee.hoursAssigned)).map((_, index) => {
                    return <option value={WorkHours[index]}>{WorkHours[index]}</option>;
                })}
            </select>
            {!props.added && <IconButton enabled={false} onClick={() => { props.onAdded(memberName, WorkHours.indexOf(hours)) }} override={24} icon={Icons.done} />}
            {!props.added && <IconButton onClick={props.onCancel} override={24} icon={Icons.cancel} />}

            {props.added && <IconButton onClick={() => { props.onAdded(memberName) }} override={24} icon={Icons.edit} />}
            {props.added && <IconButton onClick={props.onCancel} override={24} icon={Icons.delete} />}
        </Container>
    );
}

export const TeamMemberView = (props) => {
    const context = React.useContext(Context);

    return (
        <Container style={{ backgroundColor: "grey", padding: 8 }}>
            <text style={{ marginRight: 16 }}>{props.name + " - " + props.hoursAssigned}</text>
        </Container>
    );
}
