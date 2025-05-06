import FormComponent, { imageIds } from './FomComponent';
import React from 'react';
import { DeleteItem } from "../network/AwsDbUpdate";
import { GetAllFixtures, StartEditingItem, UpdateItem } from '../network/AwsDbUpdate';
import { List } from './List';
import { useWindowHeight } from '@react-hook/window-size';
import { Container } from '../assets/Container';
import { getValueFromStorage, setValueInStorage, StorageKeys } from '../storage/StorageUtils';
import { ListItem } from './ListItem';
import { MyDocument } from '../assets/MyDocument';
import { designParamsLeft } from '../assets/constants/Labels';
import { Icons } from '../assets/constants/Icons';
import { Colors } from '../assets/constants/Colors';
import { ListFiles } from '../network/AwsUploader';

export const metadata = {
    form: '',
    files: []
}

export const FixturePage = (props) => {
    const [originalData, setOriginalData] = React.useState({ ...designParamsLeft });
    const [formData, setFormData] = React.useState({});
    const [key, setKey] = React.useState(0);
    const height = useWindowHeight();
    const [items, setItems] = React.useState([]);
    const [errorMessage, setErrorMessage] = React.useState()
    const [editing, setEditing] = React.useState(false)
    const [currentItem, setCurrentItem] = React.useState()

    React.useEffect(() => {
        setValueInStorage(StorageKeys.busy, false)
    }, []);

    const onClick = (e) => {
        if (editing) {
            // UploadFiles("formData.ID", [...selectedFiles])
            //     .then(() => {
            //         UpdateItem("formData.ID", { form: formData, files: selectedFiles.map(item => "formData.ID" + "/" + item.name) })
            //             .then(() => {
            //                 setExistingFiles([...selectedFiles]);
            //                 setKey(key + 1);
            //             })
            //             .catch(setErrorMessage);
            //     }).catch(setErrorMessage);
        } else {
            StartEditingItem("formData.ID")
                .then(() => {
                    setEditing(true)
                })
                .catch(setErrorMessage);
        }

    };

    const setItem = (item) => {
        try {
            setCurrentItem(null)
            setEditing(false)
            setKey(0)

            if (currentItem?.id === item.id) {
                return
            }

            const metadata = JSON.parse(item.metadata)
            setFormData(metadata);
            setOriginalData(metadata);
            setCurrentItem(item)
            setEditing(item.currentUser === getValueFromStorage(StorageKeys.userId))
            setKey(key + 1);
        } catch (e) {
            console.log(e)
            setErrorMessage(e)
        }
    }

    const onCreate = (id) => {
        StartEditingItem(id, { ID: id }, 0, "create")
            .then(item => {
                setEditing(true)
                items.push(item);
                setItems(items);
                setValueInStorage(StorageKeys.fixtures, JSON.stringify(items));
                setValueInStorage(StorageKeys.busy, true);
                setKey(key + 1)
            })
            .catch(setErrorMessage);
    }

    const onEdited = (id, action) => {
        StartEditingItem(id, formData, currentItem.version, action)
            .then(item => {
                setEditing(!editing)
                const index = items.findIndex(item => item.id === id);
                items[index].version = item.version;
                items[index].metadata = item.metadata;
                items[index].currentUser = item.currentUser;

                setValueInStorage(StorageKeys.fixtures, JSON.stringify(items));
                setValueInStorage(StorageKeys.busy, action === "edit");
                setItems(items);

                setKey(key + 1)
            })
            .catch(setErrorMessage);
    }

    const onDelete = () => {
        DeleteItem(currentItem.id)
            .then(done => {
                const newItems = items.filter(item => item.id !== currentItem.id)
                setItems(newItems)
                setEditing(false)
                setCurrentItem(null)
                setValueInStorage(StorageKeys.fixtures, JSON.stringify(items));
            })
            .catch(error => {
                console.log(error)
            });
    }

    const title = editing ? "Save" : "Edit"
    const highlightedMap = { ...designParamsLeft };
    Object.keys(highlightedMap).forEach(item => {
        highlightedMap[item] = true
    });

    const onCancel = () => {
        setEditing(false);
        setCurrentItem(null);
        setKey(0)
    }

    return (
        <Container gap={16} style={{ display: "flex", height: "100%", justifyContent: "end" }}>
            <List
                cancel={onCancel}
                selectedItem={currentItem}
                showDelete={key > 0}
                delete={onDelete}
                editing={editing}
                showAdd={true}
                onEdited={(action) => {
                    if (action === 'edit') {
                        ListFiles(currentItem.id)
                            .then(files => {
                                formData["images"] = {}
                                files.forEach((fileName, index, _) => {
                                    formData["images"] = {
                                        ...formData["images"],
                                        [imageIds[index]]: fileName
                                    }
                                })
                                setFormData({ ...formData })
                            })
                            .catch(error => {
                                console.log(error)
                                formData["images"] = {}
                                setFormData({ ...formData })
                            })
                            .finally(() => {
                                const imagesString = getValueFromStorage(StorageKeys.images, null) ?? "{}"
                                const images = JSON.parse(imagesString) instanceof Object ? JSON.parse(imagesString) : {}
                                images[currentItem.id] = formData["images"]

                                setValueInStorage(StorageKeys.images, JSON.stringify({ ...images }))
                                onEdited(formData["ID"], action);
                            })
                    } else {
                        onEdited(formData["ID"], action);
                    }
                }}
                onCreate={() => { onCreate(formData["ID"]); }}
                lastRefreshStorageKey={StorageKeys.lastRefreshFixtures}
                apiPromise={GetAllFixtures}
                setItems={setItems}
                items={items}
                setItem={setItem}
                setValue={(key, value) => {
                    formData[new String(key)] = value
                    setFormData({ ...formData })
                }}
                getValue={key => { return formData[key] }}
                onItemSelected={setItem} >
                <div style={{ margin: 8, overflow: 'auto', "flexDirection": "column", "display": "flex" }}>
                    {items.map(item => {
                        let icon = Icons.locked;
                        if (item.currentUser === getValueFromStorage(StorageKeys.userId)) {
                            icon = Icons.owned;
                            setValueInStorage(StorageKeys.busy, true)
                        } else if (item.currentUser === "fuddu" && getValueFromStorage("busy") !== 'true') {
                            icon = Icons.avaiable;
                        } else {
                            icon = Icons.locked;
                        }

                        return (
                            <ListItem icon={icon} selected={item.id === currentItem?.id} id={item.id} onClick={() => { setItem(item) }} />
                        );
                    })}
                </div>
            </List>
            <FormComponent
                key={key}
                setValue={(key, value) => {
                    formData[new String(key)] = value
                    setFormData({ ...formData })
                }}
                getValue={key => { return formData[key] }}
                editing={editing}
                item={currentItem}
                shouldShow={true} />
            <Container direction="column" style={{ width: "100%", backgroundColor: Colors.PdfView, visibility: key > 0 ? undefined : "hidden", padding: 16, borderRadius: 8 }}>
                <MyDocument
                    currentItem={currentItem}
                    getValue={key => { return formData[key]; }}
                    highlighted={highlightedMap} />
            </Container>
        </Container>
    );
}
