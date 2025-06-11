import FormComponent, { imageIds } from './FomComponent';
import React, { useContext } from 'react';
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
import { Context } from '../Context';

export const metadata = {
    form: '',
    files: []
}

export const FixturePage = (props) => {
    const context = useContext(Context)
    const [originalData, setOriginalData] = React.useState({ ...designParamsLeft });
    const [formData, setFormData] = React.useState({});
    const [key, setKey] = React.useState(0);
    const [filteredItems, setFilteredItems] = React.useState([]);
    const [items, setItems] = React.useState([]);
    const [errorMessage, setErrorMessage] = React.useState()
    const [editing, setEditing] = React.useState(false)
    const [currentItem, setCurrentItem] = React.useState()
    const [loading, setLoading] = React.useState(false)
    const [tab, setTab] = React.useState("all")

    React.useEffect(() => {
        setValueInStorage(StorageKeys.busy, false)
        refresh(true)
    }, []);

    const setItem = (item) => {
        try {
            console.log("XXXX " + JSON.stringify(item))
            setCurrentItem(null)
            setEditing(false)
            setKey(0)

            if (item == null || currentItem?.id === item.id) {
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
                updateFilteredItems(tab, items)
                context.setModal(null)
            })
            .catch(setErrorMessage);
    }

    const onEdited = (id, action, version) => {
        setLoading(true)
        StartEditingItem(id, formData, version, action)
            .then(item => {
                setEditing(!editing)
                const index = items.findIndex(item => item.id === id);
                items[index].version = item.version;
                items[index].metadata = item.metadata;
                items[index].currentUser = item.currentUser;
                items[index].updatedAt = item.updatedAt;

                setValueInStorage(StorageKeys.fixtures, JSON.stringify(items));
                setValueInStorage(StorageKeys.busy, action === "edit");
                setItems(items);
                updateFilteredItems(tab, items)
                setKey(key + 1)
            })
            .catch(setErrorMessage)
            .finally(() => {
                setLoading(false)

            });
    }

    const onDelete = () => {
        context.setModal({
            message: "Deleting project..."
        })
        DeleteItem(currentItem.id)
            .then(done => {
                const newItems = items.filter(item => item.id !== currentItem.id)
                setItems([...newItems])
                setEditing(false)
                setCurrentItem(null)
                setValueInStorage(StorageKeys.fixtures, JSON.stringify(items));
                updateFilteredItems(tab, newItems)
                setKey(key + 1)
            })
            .catch(error => {
                console.log(error)
            })
            .finally(() => {
                context.setModal(null)
            });
    }

    const highlightedMap = { ...designParamsLeft };
    Object.keys(highlightedMap).forEach(item => {
        highlightedMap[item] = true
    });

    const onCancel = () => {
        setEditing(false);
        setCurrentItem(null);
        setKey(0)
    }

    const updateFilteredItems = React.useCallback((tab, items) => {
        if (tab === "yours") {
            const newItems = items.filter(item => item.currentUser == getValueFromStorage(StorageKeys.userId))
            setFilteredItems([...newItems.sort((a,b) => a.updatedAt < b.updatedAt)])
        } else {
            setFilteredItems([...items.sort((a,b) => a.updatedAt < b.updatedAt)])
        }
    }, [])

    const onTabChange = (tab) => {
        console.log(tab)
        updateFilteredItems(tab, items)
        setTab(tab)
    };

    const refresh = React.useCallback((fetchLive) => {
        GetAllFixtures(!fetchLive)
            .then(items => {
                setItems(items)
                updateFilteredItems(tab, items)
            })
            .catch(error => {
                console.log("Error: ", error)
            })
            .finally(() => {
            })
    }, [])

    return (
        <Container gap={16} style={{ display: "flex", height: "100%", justifyContent: "end" }}>
            <List
                tab={tab}
                refresh={refresh}
                onTabChange={onTabChange}
                setFilteredItems={setFilteredItems}
                cancel={onCancel}
                selectedItem={currentItem}
                showDelete={key > 0}
                delete={onDelete}
                editing={editing}
                showAdd={true}
                createNewProject={onCreate}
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
                                onEdited(formData["ID"], action, currentItem.version);
                            })
                    } else {
                        onEdited(formData["ID"], action, currentItem.version);
                    }
                }}
                onCreate={() => { onCreate(formData["ID"]); }}
                lastRefreshStorageKey={StorageKeys.lastRefreshFixtures}
                apiPromise={GetAllFixtures}
                setItems={items => {
                    setItems(items)
                    onTabChange(tab)
                }}
                items={items}
                setItem={setItem}
                setValue={(key, value) => {
                    formData[new String(key)] = value
                    setFormData({ ...formData })
                }}
                getValue={key => { return formData[key] }}
                onItemSelected={setItem} >
                <div key={key} style={{ margin: 8, overflow: 'auto', "flexDirection": "column", "display": "flex" }}>
                    {filteredItems.map(item => {
                        let icon = Icons.locked;
                        if (item.currentUser === getValueFromStorage(StorageKeys.userId)) {
                            icon = Icons.owned;
                            setValueInStorage(StorageKeys.busy, true)
                        } else if (item.currentUser === "none" && getValueFromStorage("busy") !== 'true') {
                            icon = Icons.avaiable;
                        } else {
                            icon = Icons.locked;
                        }

                        return (
                            <ListItem
                                icon={icon}
                                updatedAt={item.updatedAt}
                                currentUser={item.currentUser}
                                selected={item.id === currentItem?.id}
                                id={item.id}
                                onClick={() => { setItem(item) }} />
                        );
                    })}
                </div>
            </List>
            <FormComponent
                isLoading={loading}
                onDelete={() => {
                    context.setModal({
                        title: "Delete Project",
                        message: "Are you sure you want to delete the project " + currentItem.id + "?",
                        onCancel: () => { context.setModal(null) },
                        onConfirm: onDelete
                    })
                }}
                onDone={() => {
                    onEdited(currentItem.id, "done", currentItem.version);
                }}
                onEdit={() => {
                    setLoading(true)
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

                            const imagesString = getValueFromStorage(StorageKeys.images, null) ?? "{}"
                            const images = JSON.parse(imagesString) instanceof Object ? JSON.parse(imagesString) : {}
                            images[currentItem.id] = formData["images"]

                            setValueInStorage(StorageKeys.images, JSON.stringify({ ...images }))
                            onEdited(currentItem.id, "edit", currentItem.version);
                            setEditing(true)
                        })
                        .catch(error => {
                            console.log(error)
                            formData["images"] = {}
                            setFormData({ ...formData })
                        })
                        .finally(() => {
                            setLoading(false)
                        })
                }}
                isEditing={editing}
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
