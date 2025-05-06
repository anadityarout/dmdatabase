import React from 'react';
import { Colors } from '../assets/constants/Colors';
import { Icons } from '../assets/constants/Icons';
import { Container } from '../assets/Container';
import { IconButton } from '../assets/IconButton';
import { DeleteFile, S3BaseUrl, UploadFiles } from '../network/AwsUploader';
import { getValueFromStorage, StorageKeys } from '../storage/StorageUtils';
import { imageIds } from './FomComponent';

export const FileUploadComponent = (props) => {
    const imagesToChooseFrom = [null].concat(props.images ?? [])
    const ref = React.useRef(null)
    const fileExists = props.getValue(props.keyValue) != null
    const [currentFile, setCurrentFile] = React.useState();
    const [index, setIndex] = React.useState(imagesToChooseFrom.indexOf(props.getValue(props.keyValue)))
    const [dragging, setDragging] = React.useState(false);
    if (props.hide === true) {
        return null
    }

    const handleFile = (file) => {
        setCurrentFile(file)
        getImageFileAsBinary(file, result => { props.setValue(props.keyValue, result.data) })
    }
    const handleFileChange = (e) => {
        handleFile(Array.from(e.target.files)[0])
    };

    const onClick = () => {
        if (fileExists) {
            UploadFiles(props.id + "/" + props.keyValue, currentFile)
                .then(result => {
                    setCurrentFile(null)
                    props.onComplete(props.keyValue, result)
                })
                .catch(error => {
                    console.log("error: ", error)
                })
                .finally(() => {
                    props.setValue(props.keyValue, null)
                    setCurrentFile(null)
                })
        } else {
            ref.current.showPicker()
        }
    };
    const onDelete = () => {
        DeleteFile(props.keyValue)
            .then(result => {
                props.onDeleted?.(props.keyValue)
            })
            .catch(error => {
                console.log("error: ", error)
                props.onDeleted?.(props.keyValue)
            })
    };

    const rotateImage = (forward) => {
        const newIndex = (forward === true ? index + 1 : index + imagesToChooseFrom.length - 1) % imagesToChooseFrom.length
        props.setValue(props.keyValue, imagesToChooseFrom[newIndex])

        setIndex(newIndex)
    };

    const postfix = props.images ? props.getValue(props.keyValue) : props.keyValue;
    const s3Url = props.keyValue === null || props.keyValue === undefined ? null : S3BaseUrl + postfix;

    const handleDrop = (event) => {
        event.preventDefault()
        const droppedFiles = event.dataTransfer.files;
        if (droppedFiles.length > 0) {
            handleFile(droppedFiles[0])
        }
        setDragging(false)
    };

    const handleDragStart = (event) => {
        event.preventDefault();
        console.log("Start")
        setDragging(true)
    };

    const handleDragStop = (event) => {
        event.preventDefault();
        console.log("stop")
        setDragging(false)
    };

    return (
        <Container keyValue={props.keyValue} direction="column" style={{ justifyContent: "center", alignItems: "center" }}>
            <view
                contenteditable={true}
                onDragExit={handleDragStop}
                onDrop={handleDrop}
                onDragOver={event => { event.preventDefault() }}
                onDragEnter={handleDragStart}
                onPaste={handleDrop}
                style={{ display: "flex", width: 72, height: 72, backgroundColor: dragging ? Colors.Black : Colors.Grey, justifyContent: "center" }} >
                <img
                    onDrop={handleDrop}
                    alt={"Drag & drop"}
                    src={props.preview === true ? s3Url : props.getValue(props.keyValue)}
                    style={{ backgroundColor: dragging ? Colors.Black : Colors.Grey, alignSelf: "center", maxWidth: "100%", maxHeight: "100%" }} />
            </view>
            <input ref={ref} style={{ width: 0, height: 0 }} id={props.keyValue + "files"} type="file" onChange={handleFileChange} accept=".jpg,.jpeg,.png" />
            <Container hide={props.images == null || props.images == undefined} style={{ width: 72 }}>
                <IconButton disabled={imagesToChooseFrom.length === 1} icon={Icons.back} override={true} onClick={() => { rotateImage(false) }} />
                <IconButton disabled={imagesToChooseFrom.length === 1} icon={Icons.forward} override={true} onClick={() => { rotateImage(true) }} />
            </Container>
            {!props.images &&
                <button style={{ height: 24, width: 72, marginTop: 4 }} onClick={props.preview ? onDelete : onClick}>
                    {fileExists ? "Upload" : (props.preview === true ? "Delete" : "Select")}
                </button>
            }
        </Container>
    );
};

export const getImageFileAsBinary = (file, callback) => {
    const reader = new FileReader();
    reader.onload = () => {
        const binaryData = reader.result;
        const base64Data = btoa(binaryData);
        const dataURL = `data:${file.type};base64,${base64Data}`;
        callback({ file: file, name: file.name, data: dataURL, state: 0 });
    };
    reader.readAsBinaryString(file);
}
