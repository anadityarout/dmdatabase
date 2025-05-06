import React from 'react';
import { Container } from '../assets/Container';
import { getValueFromStorage, setValueInStorage, StorageKeys } from '../storage/StorageUtils';
import { Icons } from '../assets/constants/Icons';
import { IconButton } from '../assets/IconButton';
import { Colors } from '../assets/constants/Colors';
import { Divider } from '../assets/Divider';
import { ListItem } from './ListItem';

export const List = (props) => {
    const [disabled, setDisabled] = React.useState(false)
    const [state, setState] = React.useState(null)
    const [shape, setShape] = React.useState("")

    React.useEffect(() => {
        refresh(false)
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        props.setValue("ID", value);
    };

    const refresh = (fetchLive) => {
        setDisabled(true)
        props.apiPromise(!fetchLive)
            .then(items => {
                props.setItems(items)
            })
            .catch(error => {
                console.log("Error: ", error)
            })
            .finally(() => {
                setDisabled(false)
            })
    }

    const cancel = () => {
        props.cancel();
    }

    const minutesAgo = timeDifference(Date.now(), parseInt(getValueFromStorage(props.lastRefreshStorageKey, 0)))
    const deleteComponent = (
        <Container style={{ margin: 4, justifyContent: "center" }} gap={2}>
            <text style={{ width: "100%", alignContent: "center", fontSize: 16, fontWeight: "bold" }}>Deleting, sure?</text>
            <br />
            <IconButton icon={Icons.cancel} onClick={() => { setState(null); }} />
            <IconButton icon={Icons.delete} onClick={() => {
                props.delete();
                setState(null)
            }} />
        </Container>
    );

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
                props.onCreate();
                setState(null)
            }} />
        </Container>
    );

    const hideRefresh = state === null && props.selectedItem != null;
    const cannotEdit =
        getValueFromStorage(StorageKeys.busy) === 'true' ||
        (props.selectedItem == null ||
            (props.selectedItem.currentUser !== getValueFromStorage(StorageKeys.userId) && props.selectedItem.currentUser !== 'fuddu'));
    const menuComponent = (
        <Container direction="row" style={{ justifyContent: "end", margin: 4 }} gap={2}>
            {hideRefresh == false && <IconButton icon={Icons.refresh} hint={"Refresh"} onClick={refresh} />}
            {hideRefresh == true && <IconButton icon={Icons.back} hint={"Go back"} onClick={() => { props.onItemSelected(null); setState(null); }} />}
            <IconButton hide={props.selectedItem != null} hint={"Create fixture"} icon={Icons.add} onClick={() => { setState("adding"); }} />

            <IconButton icon={Icons.delete} hint={"Remove fixture"} hide={!props.showDelete || !props.editing} onClick={() => { setState("deleting"); }} />
            <div style={{ width: "100%" }} />
            <IconButton hide={getValueFromStorage("admin", false) == false || (props.selectedItem != null)} hint={"Users"} icon={Icons.users} onClick={() => { setState("users"); }} />
            <IconButton hide={props.selectedItem?.currentUser !== getValueFromStorage(StorageKeys.userId)} hint={"Save fixture"} icon={Icons.done} onClick={() => { props.onEdited("done"); }} />
            <IconButton hide={props.selectedItem?.currentUser !== 'fuddu' || getValueFromStorage(StorageKeys.busy) === 'true'} hint={"Edit fixture"} icon={Icons.edit} onClick={() => { props.onEdited("edit"); }} />
        </Container>
    );

    const backComponent = (
        <Container direction="row" style={{ justifyContent: "end", margin: 4 }} gap={2}>
            <div style={{ width: "100%" }} />
        </Container>
    );

    return (
        <Container direction="column" style={{ background: Colors.FixtureList, borderRadius: 8, padding: 2, width: "20%" }}>
            {state === "adding" && addComponent}
            {state == null && menuComponent}
            {state == "deleting" && deleteComponent}
            {state == "images" && backComponent}

            <Divider marginBottom={8} marginTop={2} />
            {props.children}
        </Container>
    );
}

function timeDifference(currentMillis, savedMillis) {
    const diffMillis = currentMillis - savedMillis;
    const diffMinutes = Math.floor(diffMillis / (1000 * 60));

    return `${diffMinutes > 60 ? "> 60" : diffMinutes} min ago`;
}