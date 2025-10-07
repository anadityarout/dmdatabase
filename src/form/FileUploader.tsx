// @ts-nocheck
import React from 'react';
import { Colors } from '../assets/constants/Colors';
import { Icons } from '../assets/constants/Icons';
import { Container } from '../assets/Container';
import { IconButton } from '../assets/IconButton';
import { Context } from '../Context';
import { DeleteFile, S3BaseUrl, UploadFiles } from '../network/AwsUploader';

export const FileUploadComponent = (props) => {
    const context = React.useContext(Context);

    const imagesToChooseFrom = [null].concat(props.images ?? [])
    const ref = React.useRef(null)
    const [currentFile, setCurrentFile] = React.useState();
    const [toUpload, setToUpload] = React.useState();
    const fileExists = currentFile != null
    const [index, setIndex] = React.useState(imagesToChooseFrom.indexOf(props.value))
    const [dragging, setDragging] = React.useState(false);
    
    if (props.hide === true) {
        return null
    }

    const handleFile = (file) => {
        setToUpload(file)
        getImageFileAsBinary(file, result => { setCurrentFile(result.data) })
    }
    const handleFileChange = (e) => {
        handleFile(Array.from(e.target.files)[0])
    };

    const onUpload = () => {
        if (fileExists) {
            UploadFiles(props.id + "/" + props.keyValue, toUpload)
                .then(result => {
                    setCurrentFile(null)
                    props.onComplete(result)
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
        context.setModal({
            title: "Deleting image",
            message: "Are you sure you want to delete this image?",
            onConfirm: () => {
                DeleteFile(props.keyValue)
                    .then(result => {
                        props.onDeleted?.(props.keyValue)
                    })
                    .catch(error => {
                        console.log("error: ", error)
                        props.onDeleted?.(props.keyValue)
                    })
                    .finally(() => {
                        context.setModal(null)
                    })
            },
            onCancel: () => { context.setModal(null); }
        })
    };
    
    const onClear = () => {
        setCurrentFile(null)
    }

    const rotateImage = (forward) => {
        let newIndex = index == -1 ? 0 : index;
        newIndex = (forward === true ? newIndex + 1 : newIndex + imagesToChooseFrom.length - 1) % imagesToChooseFrom.length
        props.setValue(props.keyValue, imagesToChooseFrom[newIndex])

        setIndex(newIndex)
    };

    const s3Url = S3BaseUrl + props.value;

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
                    src={props.preview === true ? s3Url : currentFile}
                    style={{ backgroundColor: dragging ? Colors.Black : Colors.Grey, alignSelf: "center", maxWidth: "100%", maxHeight: "100%" }} />
            </view>
            <input ref={ref} style={{ width: 0, height: 0 }} id={props.keyValue + "files"} type="file" onChange={handleFileChange} accept=".jpg,.jpeg,.png" />
            <Container hide={props.images == null || props.images == undefined} style={{ width: 72 }}>
                <IconButton disabled={imagesToChooseFrom.length === 1} icon={Icons.back} override={true} onClick={() => { rotateImage(false) }} />
                <IconButton disabled={imagesToChooseFrom.length === 1} icon={Icons.forward} override={true} onClick={() => { rotateImage(true) }} />
            </Container>
            {!props.images &&
                <Container style={{ height: 24, marginTop: 8 }}>
                    <button hidden={fileExists == false} onClick={onClear}>
                        Cancel
                    </button>
                    <button disabled={props.preview && props.cannotDelete} onClick={props.preview ? onDelete : onUpload} >
                        {fileExists ? "Upload" : (props.preview === true ? "Delete" : "Select")}
                    </button>
                </Container>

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

