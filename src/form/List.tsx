// @ts-nocheck
import React, { useContext } from 'react';
import { Container } from '../assets/Container';
import { getValueFromStorage, setValueInStorage, StorageKeys } from '../storage/StorageUtils';
import { Icons } from '../assets/constants/Icons';
import { IconButton } from '../assets/IconButton';
import { Colors } from '../assets/constants/Colors';
import { Divider } from '../assets/Divider';
import { ListItem } from './ListItem';
import { Selector } from '../assets/Selector';
import { Context } from '../Context';

export const List = (props) => {
    const context = useContext(Context)
    const [state, setState] = React.useState(null)

    const handleChange = (e) => {
        const { name, value } = e.target;
        props.setValue("ID", value);
    };

    const addComponent = (
        <Container style={{ justifyContent: "center" }} gap={2}>
            <input
                disabled={props.isDisabled === true}
                placeholder="Project name"
                style={{ fontWeight: "normal", fontSize: 16, maxWidth: "50%" }}
                type="text" name={"ID"} value={props.getValue("ID")}
                onChange={handleChange} />
            <br />
            <IconButton icon={Icons.cancel} hint="Cancel" onClick={() => { setState(null); }} />
            <IconButton icon={Icons.done} hint="Confirm" onClick={() => {

                // props.onCreate();
                // setState(null)
            }} />
        </Container>
    );

    const menuComponent = (
        <Container direction="row" style={{ justifyContent: "end", margin: 4 }} gap={2}>
            <IconButton icon={Icons.refresh} hint={"Refresh"} onClick={props.refresh} />
            <IconButton
                hide={getValueFromStorage(StorageKeys.busy, "false") === "true"}
                hint={"Create fixture"}
                icon={Icons.add}
                onClick={() => {
                    context.setModal({
                        title: "New Project",
                        onCancel: () => { context.setModal(null) },
                        onConfirm: (name) => { props.createNewProject(name) },
                        placeholder: "Enter project name",
                        confirmLabel: "CONFIRM"
                    })
                }}
            />

            <div style={{ width: "100%" }} />
            <IconButton hide={getValueFromStorage("admin", 'false') == 'false' || (props.selectedItem != null)} hint={"Users"} icon={Icons.users} onClick={() => { setState("users"); }} />
        </Container>
    );

    return (
        <Container direction="column" style={{ background: Colors.FixtureList, borderRadius: 8, padding: 2, width: "20%" }}>
            {state === "adding" && addComponent}
            {state == null && menuComponent}
            {/* {state == "deleting" && deleteComponent}
            {state == "images" && backComponent} */}

            <Divider marginBottom={8} marginTop={2} />
            <Container style={{ background: Colors.FixtureList, width: "100%", justifyContent: "center" }}>
                <Selector style={{ width: "100%" }} title={"All"} selected={props.tab === "all"} onClick={() => { props.onTabChange("all") }} />
                <Selector style={{ width: "100%" }} title={"Yours"} selected={props.tab !== "all"} onClick={() => { props.onTabChange("yours") }} />
            </Container>
            {props.children}
        </Container>
    );
}

function timeDifference(currentMillis, savedMillis) {
    const diffMillis = currentMillis - savedMillis;
    const diffMinutes = Math.floor(diffMillis / (1000 * 60));

    return `${diffMinutes > 60 ? "> 60" : diffMinutes} min ago`;
}

