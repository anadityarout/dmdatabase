// @ts-nocheck
import React, { useState } from 'react';

export const getImageFileAsBinary = (file, callback) => {
    if (file.type === "application/pdf") {
        callback({ name: file.name, data: '' });
        return;
    }
    const reader = new FileReader();
    reader.onload = () => {
        const binaryData = reader.result;
        const base64Data = btoa(binaryData);
        const dataURL = `data:${file.type};base64,${base64Data}`;
        callback({ file: file, name: file.name, data: dataURL, state: 0 });
    };
    reader.readAsBinaryString(file);
}

const PATH = "https://fixture-db-files.s3.amazonaws.com";

export const FilePreviewContainer = (props) => {
    const [previews, setPreviews] = React.useState([]);

    React.useEffect(() => {
        setPreviews([]);
        if (props.length > 0)
            props.filteredFiles.forEach(file => {
                if (props.useUrl === true) {
                    setPreviews(previews => [...previews, { file: file, name: file, data: PATH + "/" + file, state: 0 }]);
                } else {
                    getImageFileAsBinary(file, dataURL => { setPreviews(previews => [...previews, dataURL]); });
                }
            });
    }, [props.length]);


    return (
        <div className="previews" >
            {previews.map((preview, index) => (
                <div style={{ backgroundColor: "grey", padding: 8, margin: 8 }}>
                    <img key={index} src={preview.data} alt={`${preview.name}`} style={{ height: '64px' }} />
                    <br />
                    <button
                        disabled={preview.state > 0 || !props.editing}
                        value={preview.name} onClick={(e) => {
                            if (window.confirm("Are you sure?" + e.target.value)) {
                                props.delete(e.target.value);
                            }
                        }}>{preview.state === 1 ? "Uploading" : preview.state === 2 ? "Uploaded" : "Delete"}</button>
                </div>
            ))}
        </div>
    );
};

