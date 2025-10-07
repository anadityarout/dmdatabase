// @ts-nocheck
import React, { createRef, useContext, useRef } from 'react';
import { Container } from '../assets/Container';
import { designParamsLeft, designParamsLeftTitle, designParamsRight } from "../assets/constants/Labels"
import { FileUploadComponent } from './FileUploader';
import { Nomenclature } from '../assets/constants/Nomenclature';
import { Colors } from '../assets/constants/Colors';
import { getValueFromStorage, setValueInStorage, StorageKeys } from '../storage/StorageUtils';
import { IconButton } from '../assets/IconButton';
import { Icons } from '../assets/constants/Icons';
import { DateField, Dropdown, FixtureDetails, InputField } from './FixtureDetails';
import { ListImageFiles } from '../network/AwsUploader';
import Accordion from '../assets/Accordian';
import { TextView } from '../assets/TextView';
import { Context } from '../Context';

const FormComponent = (props) => {
    const context = useContext(Context)
    const [view, setView] = React.useState("edit");
    const [visible, setVisible] = React.useState("Design Intent");
    const maxHeight = getValueFromStorage("height") + "px"
    const [selectedReference, setSelectedReference] = React.useState();
    const [refreshKey, setRefreshKey] = React.useState(0);
    const areas = props.getValue("areas")?.keys ?? []
    const [isOpen, setIsOpenValue] = React.useState(props.getValue("tab"));

    const setIsOpen = (value) => {
        props.setValue("tab", value)
        setIsOpenValue(value)
    }

    if (!props.shouldShow) { return null }

    const onReferenceUpdated = () => {
        setVisible("Design Intent")

        const reference = props.getValue("Reference")
        setFixtureDetail("Application", Nomenclature.Application[reference ? reference[0] : null])
        setFixtureDetail("Mounting", Nomenclature.MountingLabels[reference ? reference[1] : null])
        setFixtureDetail("Fixture Name", Nomenclature.Application[reference ? reference[0] : null] + " " + Nomenclature.MountingLabels[reference ? reference[1] : null])
        setRefreshKey(refreshKey + 1)
    }

    const handleGlobalChange = (e) => {
        let { name, value } = e.target;

        if (name === "Reference") {
            onReferenceUpdated()
        }

        if (name === "Area") {
            props.setValue("Reference", props.getValue("areas").values[value].keys[0])
            setVisible(null)
            setRefreshKey(refreshKey + 1)
        }

        props.setValue(name, value);
    }

    const setFixtureDetail = (key, value) => {
        const selectedArea = props.getValue("Area")
        const selectedReference = props.getValue("Reference");

        const areas = props.getValue("areas");
        const reference = areas.values[selectedArea].values[selectedReference];

        reference[key] = value;
        areas.values[selectedArea].values[selectedReference] = reference;

        props.setValue("areas", areas);
    };

    const getFixtureDetail = (key) => {
        const selectedArea = props.getValue("Area")
        const selectedReference = props.getValue("Reference");

        if (selectedReference == null) {
            return
        }

        const areas = props.getValue("areas").values
        const reference = areas[selectedArea]?.values[selectedReference]

        return reference?.[key]
    };

    const reset = (e) => {
        const { name, value } = e.target;
        props.setValue(name, value);
    };

    const showSection = (e) => {
        const { _, value } = e.target;
        if (value === visible) {
            setVisible(null)
        } else {
            setVisible(value)
        }
    }

    const owned = props.item?.currentUser == getValueFromStorage(StorageKeys.userId);
    const additionalName = owned ? props.item?.currentUser + " (you)" : props.item?.currentUser
    const selectedArea = props.getValue("Area")
    const references = props.getValue("areas")?.values?.[selectedArea]?.keys ?? []

    const onArea = (area) => {
        if (area == null) {
            return
        }

        const areas = props.getValue("areas") ?? { keys: [], values: {} }
        areas.keys.push(area)
        areas.values[area] = { keys: [], values: {} }
        props.setValue("areas", areas)
        props.setValue("Area", area)
    }

    const onReferenceAdded = (reference) => {
        const selectedArea = props.getValue("Area")
        const areas = props.getValue("areas")

        if (reference == null || selectedArea == null) {
            return
        }

        const references = areas.values[selectedArea]
        references.keys.push(reference)

        const updatedReference = { Reference: reference }

        Object
            .keys(designParamsLeft.Mechanical)
            .concat(Object.keys(designParamsLeft.Electrical))
            .concat(Object.keys(designParamsLeft.Optical))
            .concat(Object.keys(designParamsLeft['Special Considerations']))
            .concat(designParamsRight['Project Typified On'])
            .concat(["Images", "Application Image", "Mounting Instructions"])
            .forEach(value => {
                updatedReference[value] = '';
            })

        references.values[reference] = updatedReference;
        areas.values[selectedArea] = references;


        props.setValue("areas", areas)
        props.setValue("Reference", reference)

        setSelectedReference(references)
        onReferenceUpdated()
    }

    const areasExist = props.getValue("areas")?.keys?.length > 0;

    const editingToolbar = () => {
        return (
            <Container>
                <IconButton override={24} icon={Icons.delete} onClick={props.onDelete} />
                <div style={{ marginRight: 6 }} />
                <IconButton override={24} icon={Icons.done} onClick={props.onDone} />
            </Container>
        )
    };

    const viewingToolbar = () => {
        return (
            <Container>
                <IconButton
                    override={24}
                    icon={Icons.images}
                    hide={props.item == null}
                    onClick={() => { setView("images"); }}
                />
                <div style={{ marginRight: 6 }} />
                <IconButton
                    override={24}
                    icon={Icons.edit}
                    hide={props.item == null}
                    disabled={props.item?.currentUser !== 'none' || getValueFromStorage(StorageKeys.busy) == "true"}
                    onClick={props.onEdit} />
            </Container>
        )
    };

    const loadingToolbar = () => {
        return (
            <Container>
                <IconButton
                    override={24}
                    icon={Icons.loading}
                    disabled={true} />
            </Container>
        )
    };

    return (
        <Container
            setHeight={(height, width) => { if (getValueFromStorage("height") == null) { setValueInStorage("height", height); setValueInStorage("width", width) } }}
            direction={"column"}
            style={{ height: maxHeight, background: Colors.InputForm, maxWidth: "30%", width: "30%", borderRadius: 8, padding: 4 }}>
            <Container style={{ margin: 10 }}>
                <TextView style={{ justifyContent: "left", width: "100%", fontSize: 20, fontWeight: "bold", textOverflow: 'ellipsis', overflow: "hidden", whiteSpace: "nowrap" }} text={props.item?.id} />
                {props.isEditing && props.isLoading == false && editingToolbar()}
                {!props.isEditing && props.isLoading == false && viewingToolbar()}
                {props.isLoading === true && loadingToolbar()}
            </Container>


            <div style={{ marginBottom: 16, height: 2, width: "100%", backgroundColor: Colors.Orange }} />

            {props.item !== null && !props.isEditing && view == "images" && <Container>
                <ImagesContainer
                    currentItem={props.item}
                    setValue={props.setValue}
                    getValue={props.getValue} />
            </Container>}

            <Container direction={"column"} key={props.key} style={{ overflowY: 'scroll', visibility: !owned ? "hidden" : undefined }}>
                <Accordion title="Project Details" isOpen={isOpen} setIsOpen={setIsOpen}>
                    <DateField
                        handleChange={handleGlobalChange}
                        reset={reset}
                        data={props.getValue("date")}
                        label="date" />
                    <InputField
                        handleChange={handleGlobalChange}
                        reset={reset}
                        data={props.getValue("Project")}
                        label="Project" />

                    <InputField
                        handleChange={handleGlobalChange}
                        reset={reset}
                        data={props.getValue("Location")}
                        label="Location" />

                    <InputField
                        handleChange={handleGlobalChange}
                        reset={reset}
                        data={props.getValue("dwgRef")}
                        label="dwgRef" />
                </Accordion>

                <Accordion title={"Area Details"} subtitle={props.getValue("areas")?.keys.length} isOpen={isOpen} setIsOpen={setIsOpen}>
                    <Dropdown
                        delete={area => {
                            const savedAreas = props.getValue("areas")
                            savedAreas.keys = savedAreas.keys.filter(item => item !== area)
                            savedAreas.values[area] = null

                            props.setValue("areas", { ...savedAreas })
                            props.setValue("Area", savedAreas.keys[0])
                            setRefreshKey(refreshKey + 1)
                        }}
                        label={"Area"}
                        setValue={onArea}
                        data={props.getValue("Area")}
                        showAdd={true}
                        values={areas ?? []}
                        handleChange={handleGlobalChange} />

                    <Container hide={props.hide === true} direction={"column"}>
                        <Container style={{ marginTop: 20, marginBottom: 8, height: 2, width: "100%", backgroundColor: Colors.Orange }} />

                        <Dropdown
                            delete={reference => {
                                const savedAreas = props.getValue("areas")
                                savedAreas.values[props.getValue("Area")].keys = savedAreas.values[props.getValue("Area")].keys.filter(item => item !== reference)
                                savedAreas.values[props.getValue("Area")].values[reference] = null

                                props.setValue("areas", { ...savedAreas })
                                props.setValue("Reference", savedAreas.values[props.getValue("Area")].keys[0])
                                setRefreshKey(refreshKey + 1)
                            }}
                            matcher={value => {
                                return Nomenclature.Application[value[0]] == null || Nomenclature.MountingLabels[value[1]] == null;
                            }}
                            hide={!areasExist}
                            label={"Reference"}
                            setValue={onReferenceAdded}
                            data={props.getValue("Reference")}
                            showAdd={true}
                            values={references}
                            capital={true}
                            handleChange={handleGlobalChange} />

                        <FixtureDetails
                            currentItem={props.item}
                            key={refreshKey}
                            visible={visible}
                            showSection={showSection}
                            onReferenceAdded={onReferenceAdded}
                            setValue={setFixtureDetail}
                            references={references}
                            getValue={getFixtureDetail}
                            getGlobalValue={props.getValue} />

                    </Container>
                </Accordion>
            </Container>
        </Container>
    );
};

const ImagesContainer = (props) => {
    const images = getValueFromStorage(StorageKeys.images, "{}")
    const [currentImages, setCurrentImages] = React.useState(JSON.parse(images)[props.currentItem?.id] ?? [])

    const addItem = (url) => {
        const newImages = [...currentImages, url]
        setCurrentImages(newImages)

        const existingImages = JSON.parse(getValueFromStorage(StorageKeys.images))
        existingImages[props.currentItem.id] = [...newImages]

        setValueInStorage(StorageKeys.images, JSON.stringify(existingImages))
        props.setValue("images", newImages)
    }

    const removeItem = (url) => {
        const newImages = currentImages.filter(image => image !== url)
        setCurrentImages([...newImages])

        const existingImages = JSON.parse(getValueFromStorage(StorageKeys.images))
        existingImages[props.currentItem.id] = [...newImages]

        setValueInStorage(StorageKeys.images, JSON.stringify(existingImages))
        props.setValue("images", newImages)
    }

    React.useState(() => {
        ListImageFiles(props.currentItem.id)
            .then(result => {
                setCurrentImages(() => [...result]);
            })
            .catch(error => { console.log("Error fetching images: " + error); })
    }, [props.currentItem.id]);

    const cannotDelete = () => {
        const areas = props.getValue("areas");
        let cannotDelete = false;
        if (!areas) {
            return cannotDelete
        }

        areas.keys.forEach(areaName => { 
            const area = areas.values[areaName];
            area.keys.forEach(fixtureName => {
                const fixture = area.values[fixtureName];
                const imageIds = ["image1", "image2", "image3", "image4", "image5", "image6", "image7", "image8"]
                imageIds.forEach(imageId => {
                    if (fixture[imageId] != null) {
                        cannotDelete = true;
                        return;
                    }
                })
            })
        });

        return cannotDelete
    };

    return (
        <Container hide={props.hide} direction="column" style={{ width: "100%", justifyContent: "center" }}>
            {<FileUploadComponent
                id={props.currentItem?.id}
                keyValue={"image"}
                setValue={props.setValue}
                getValue={props.getValue}
                value={props.currentItem.image}
                onComplete={addItem}
            />
            }

            <Container hide={props.hide} direction="row" gap={16} style={{ width: "100%", justifyContent: "center", marginTop: 8 }}>
                <FileUploadComponent
                    id={props.currentItem?.id}
                    hide={currentImages.length == 0}
                    onDeleted={removeItem}
                    preview={true}
                    cannotDelete={cannotDelete()}
                    value={currentImages[0]}
                    keyValue={currentImages[0]} />

                <FileUploadComponent
                    id={props.currentItem?.id}
                    hide={currentImages.length <= 1}
                    onDeleted={removeItem}
                    preview={true}
                    value={currentImages[1]}
                    keyValue={currentImages[1]} />

                <FileUploadComponent
                    id={props.currentItem?.id}
                    hide={currentImages.length <= 2}
                    onDeleted={removeItem}
                    preview={true}
                    value={currentImages[2]}
                    keyValue={currentImages[2]} />
            </Container>
            <Container hide={props.hide} direction="row" gap={16} style={{ width: "100%", justifyContent: "center", marginTop: 4 }}>
            <FileUploadComponent
                    id={props.currentItem?.id}
                    hide={currentImages.length <= 3}
                    onDeleted={removeItem}
                    preview={true}
                    value={currentImages[3]}
                    keyValue={currentImages[3]} />

                <FileUploadComponent
                    id={props.currentItem?.id}
                    hide={currentImages.length <= 4}
                    onDeleted={removeItem}
                    preview={true}
                    value={currentImages[4]}
                    keyValue={currentImages[4]} />

                <FileUploadComponent
                    id={props.currentItem?.id}
                    hide={currentImages.length <= 5}
                    onDeleted={removeItem}
                    preview={true}
                    value={currentImages[5]}
                    keyValue={currentImages[5]} />
            </Container>
            <Container hide={props.hide} direction="row" gap={16} style={{ width: "100%", justifyContent: "center", marginTop: 4 }}>
            <FileUploadComponent
                    id={props.currentItem?.id}
                    hide={currentImages.length <= 6}
                    onDeleted={removeItem}
                    preview={true}
                    value={currentImages[6]}
                    keyValue={currentImages[6]} />

                <FileUploadComponent
                    id={props.currentItem?.id}
                    hide={currentImages.length <= 7}
                    onDeleted={removeItem}
                    preview={true}
                    value={currentImages[7]}
                    keyValue={currentImages[7]} />

                <FileUploadComponent
                    id={props.currentItem?.id}
                    hide={currentImages.length <= 8}
                    onDeleted={removeItem}
                    preview={true}
                    value={currentImages[8]}
                    keyValue={currentImages[8]} />
            </Container>
        </Container>
    )
};

export default FormComponent;

