import React from "react";
import { Colors } from "../assets/constants/Colors";
import { Icons } from "../assets/constants/Icons";
import { designParamsLeft, designParamsLeftTitle, designParamsRight, pdfDesignParamsLeft } from "../assets/constants/Labels";
import { Nomenclature } from "../assets/constants/Nomenclature";
import { Container } from "../assets/Container";
import { IconButton } from "../assets/IconButton";
import { ListFiles } from "../network/AwsUploader";
import { getValueFromStorage } from "../storage/StorageUtils";
import { FileUploadComponent } from "./FileUploader";

const width = 88;
export function FixtureDetails(props) {
    const [section, setSection] = React.useState("Design Intent")
    const reset = props.reset;

    React.useEffect(() => {
        setSection("Design Intent")
    }, [props.key]);

    const handleChange = (e) => {
        let { name, value } = e.target;
        props.setValue(name, value);
    };

    const images = JSON.parse(getValueFromStorage("images", null) ?? "{}")[props.currentItem?.id] ?? {}
    return (
        <Container key={props.key} hide={props.references.length == 0} direction={"column"}>
            <Dropdown
                label={"Application"}
                defaultLabel={"-- Application --"}
                values={Object.values(Nomenclature.Application)}
                data={props.getValue("Application")}
                handleChange={handleChange} />

            <div style={{ marginTop: 24, marginBottom: 16, height: 2, width: "100%", backgroundColor: Colors.Orange }} />

            <InputField
                handleChange={handleChange}
                reset={reset}
                data={props.getValue("Fixture Name") ?? "Fixture Name"}
                label="Fixture Name" />

            <Dropdown
                label={"Edit Section"}
                data={section}
                values={["Design Intent", "Mechanical", "Electrical", "Optical", "Special Considerations", "Project Typified On", "Images", "Application Image", "Mounting Instructions", "Highlight"]}
                handleChange={(e) => {
                    let { name, value } = e.target;
                    setSection(value)
                }} />

            <div style={{ marginTop: 24, marginBottom: 16, height: 2, width: "100%", backgroundColor: Colors.Orange }} />

            {section === "Highlight" && pdfDesignParamsLeft.Mechanical.concat(pdfDesignParamsLeft.Optical).concat(pdfDesignParamsLeft.Electrical).map(label => {
                return (
                    <Container style={{ alignItems: "center" }}>
                        <input
                            style={{ width: 20, height: 20 }}
                            type="checkbox"
                            id={label}
                            checked={props.getValue(label + "!!!highlighted") === 'on'}
                            name={label + "!!!highlighted"}
                            onChange={e => {
                                e.target.value = e.target.checked ? "on" : "off"
                                handleChange(e)
                            }} />
                        <label style={{ textAlign: "left", fontWeight: "normal", fontSize: 20, width: width + "%" }} for={label}>{label}</label>
                        <text style={{ fontWeight: "bold", fontSize: "24px" }}>{props.label}</text>
                    </Container>
                )
            })}

            {section === "Mechanical" && Object.keys(designParamsLeft["Mechanical"]).map(label => {
                const inputType = designParamsLeft["Mechanical"][label]

                if (inputType === "text") {
                    return (
                        <InputField
                            handleChange={handleChange}
                            reset={reset}
                            data={props.getValue(label)}
                            label={label} />
                    )
                } else if (inputType.inputType === "choice") {
                    return (
                        <Dropdown
                            values={Object.keys(inputType.values)}
                            handleChange={handleChange}
                            reset={reset}
                            data={props.getValue(label)}
                            label={label} />
                    )
                } else {

                }
            })}

            {section === "Electrical" && Object.keys(designParamsLeft["Electrical"]).map(label => {
                const inputType = designParamsLeft["Electrical"][label]

                if (inputType === "text") {
                    return (
                        <InputField
                            handleChange={handleChange}
                            reset={reset}
                            data={props.getValue(label)}
                            label={label} />
                    )
                } else if (inputType.inputType === "choice") {
                    return (
                        <Dropdown
                            values={Object.keys(inputType.values)}
                            handleChange={handleChange}
                            reset={reset}
                            data={props.getValue(label)}
                            label={label} />
                    )
                } else {

                }
            })}

            {section === "Optical" && Object.keys(designParamsLeft["Optical"]).map(label => {
                const inputType = designParamsLeft["Optical"][label]

                if (inputType === "text") {
                    return (
                        <InputField
                            handleChange={handleChange}
                            reset={reset}
                            data={props.getValue(label)}
                            label={label} />
                    )
                } else if (inputType.inputType === "choice") {
                    return (
                        <Dropdown
                            values={Object.keys(inputType.values)}
                            handleChange={handleChange}
                            reset={reset}
                            data={props.getValue(label)}
                            label={label} />
                    )
                } else {

                }
            })}

            {section === "Project Typified On" && designParamsRight['Project Typified On'].map(label => {
                return (
                    <InputField
                        handleChange={handleChange}
                        reset={reset}
                        data={props.getValue(label)}
                        label={label} />
                )
            })}

            {section === "Design Intent" && designParamsLeftTitle.map(label => {
                return (
                    <InputField
                        handleChange={handleChange}
                        reset={reset}
                        maxLength={10}
                        data={props.getValue(label)}
                        label={label} />
                )
            })}

            {section === "Special Considerations" && Object.keys(designParamsLeft['Special Considerations']).map(label => {
                return (
                    <InputField
                        handleChange={handleChange}
                        reset={reset}
                        data={props.getValue(label)}
                        label={label} />
                )
            })}

            <Container hide={section !== "Images"} direction="row" gap={16} style={{ width: "100%", justifyContent: "center", marginTop: 16 }}>
                <FileUploadComponent preview={true} images={Object.values(images)} value={props.getValue("image1")} keyValue={"image1"} setValue={props.setValue} getValue={props.getValue} />
                <FileUploadComponent preview={true} images={Object.values(images)} value={props.getValue("image2")} keyValue={"image2"} setValue={props.setValue} getValue={props.getValue} />
                <FileUploadComponent preview={true} images={Object.values(images)} value={props.getValue("image3")} keyValue={"image3"} setValue={props.setValue} getValue={props.getValue} />
            </Container>

            <Container hide={section !== "Application Image"} direction="row" gap={16} style={{ width: "100%", justifyContent: "center", marginTop: 16 }}>
                <FileUploadComponent preview={true} images={Object.values(images)} value={props.getValue("image4")} keyValue={"image4"} setValue={props.setValue} getValue={props.getValue} />
            </Container>

            <Container hide={section !== "Mounting Instructions"} direction="row" gap={16} style={{ width: "100%", justifyContent: "center", marginTop: 16 }}>
                <FileUploadComponent preview={true} images={Object.values(images)} value={props.getValue("image5")} keyValue={"image5"} setValue={props.setValue} getValue={props.getValue} />
                <FileUploadComponent preview={true} images={Object.values(images)} value={props.getValue("image6")} keyValue={"image6"} setValue={props.setValue} getValue={props.getValue} />
                <FileUploadComponent preview={true} images={Object.values(images)} value={props.getValue("image7")} keyValue={"image7"} setValue={props.setValue} getValue={props.getValue} />
                <FileUploadComponent preview={true} images={Object.values(images)} value={props.getValue("image8")} keyValue={"image8"} setValue={props.setValue} getValue={props.getValue} />
            </Container>
        </Container>
    );
}

export function DateField(props) {
    return (
        <div style={{}}>
            <text style={{ fontWeight: "bold", fontSize: "24px" }}>{props.label}</text>
            <br />
            <input
                disabled={props.isDisabled === true}
                style={{ fontWeight: "normal", fontSize: "24px", width: width + "%" }}
                type="date" name={props.label} value={props.data}
                onChange={props.handleChange} />
            <br />
        </div>
    );
};

export function InputField(props) {
    return (
        <div>
            <text style={{ fontWeight: "bold", fontSize: "24px" }}>{props.label}</text>
            <br />
            <input
                maxlength={props.maxLength}
                disabled={props.isDisabled === true}
                style={{ fontWeight: "normal", fontSize: "24px", width: width + "%" }}
                type="text" name={props.label} value={props.data}
                onChange={props.handleChange} />
            <br />
        </div>
    );
};

export function Dropdown(props) {
    const [adding, setAdding] = React.useState(props.values?.length === 0);
    const [deleting, setDeleting] = React.useState(false);
    const [value, setValue] = React.useState('');
    const ref = React.useRef()

    if (props.hide === true) {
        return null
    }

    const handleAreas = (e) => {
        const { _, value } = e.target;
        setValue(value);
    };

    const deleteComponent = (
        <Container style={{ justifyContent: "center", width: "100%" }} gap={2}>
            <text style={{ width: "100%", alignContent: "center", fontSize: 16, fontWeight: "bold" }}>Deleting, sure?</text>
            <IconButton override={true} icon={Icons.cancel} onClick={() => { setDeleting(false); }} />
            <IconButton override={true} icon={Icons.delete} onClick={() => {
                props.delete?.(props.data);
                setDeleting(false)
            }} />
        </Container>
    );

    const addComponent = (
        <Container style={{ justifyContent: "center" }} gap={2}>
            <input
                disabled={props.isDisabled === true}
                placeholder={"Enter name..."}
                autofocus={true}
                style={{ fontWeight: "normal", fontSize: 20, width: "100%" }}
                type="text" name={"ID"} value={props.capital == true ? value.toUpperCase() : value}
                onChange={handleAreas} />
            <IconButton disabled={props.values?.length == 0} override={true} icon={Icons.cancel} hint="Cancel" onClick={() => {
                setAdding(null);
                setValue('')
            }} />
            <IconButton disabled={(value ?? '').length == 0 || props.values?.includes(value) || props.matcher?.(value)} override={true} icon={Icons.done} hint="Confirm" onClick={() => {
                props.setValue(value)
                setAdding(null)
                setValue('')
            }} />
        </Container>
    );


    return (
        <Container direction={"column"} style={{ alignItems: "center", width: "100%" }}>
            <Container direction={"column"} style={{ alignItems: "center", width: (width + 3) + "%" }}>
                <text style={{ fontWeight: "bold", fontSize: "24px" }}>{props.label}</text>
                {(props.values?.length === 0 || adding) && addComponent}
                {deleting && deleteComponent}
                <Container hide={(props.values?.length === 0 || adding || deleting) == true} style={{ width: "100%" }}>
                    <select
                        ref={ref}
                        onChange={props.handleChange}
                        name={props.label}
                        id={props.label}
                        value={props.data}
                        style={{ fontWeight: "normal", fontSize: 20, textAlign: "center", width: "100%" }} >
                        {props.defaultLabel && <option disabled selected value>{props.defaultLabel}</option>}
                        {props.values?.map(item => {
                            return (
                                <option style={{ fontWeight: "normal", fontSize: 20, textAlignLast: "center" }} value={item}>{item}</option>
                            );
                        })}
                    </select>
                    {props.showAdd && <IconButton override={true} icon={Icons.add} onClick={() => { setAdding(true); }} />}
                    {props.showAdd && <IconButton override={true} icon={Icons.delete} onClick={() => { setDeleting(true); }} />}
                </Container>
            </Container>
        </Container>
    );
};