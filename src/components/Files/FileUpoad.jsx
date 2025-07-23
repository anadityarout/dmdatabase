// components/Files/FileUpload.jsx
import React, { useState } from 'react';

const FileUpload = () => {
  const [files, setFiles] = useState([]);

  const handleFileChange = (e) => {
    const uploadedFiles = Array.from(e.target.files);
    const filePreviews = uploadedFiles.map(file => ({
      name: file.name,
      size: file.size,
      type: file.type
    }));
    setFiles([...files, ...filePreviews]);
  };

  return (
    <div>
      <h2>Upload Files</h2>
      <input type="file" multiple onChange={handleFileChange} />

      {files.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h4>Uploaded Files:</h4>
          {files.map((file, index) => (
            <div key={index} style={{ borderBottom: '1px solid #ccc', padding: '5px 0' }}>
              <strong>{file.name}</strong> ({file.type || 'unknown'}, {Math.round(file.size / 1024)} KB)
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
