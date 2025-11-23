// @ts-nocheck
import React, { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { DeleteFile, DeleteFolder, ListBucketContents, S3BaseUrl, UploadFiles } from "../../network/AwsUploader";
import PaginationControls from "../components/PaginationControls";

const formatSize = (size) => {
  if (size >= 1_000_000_000) return `${Math.round(size / 1_000_000_000)} GB`;
  if (size >= 1_000_000) return `${Math.round(size / 1_000_000)} MB`;
  if (size >= 1_000) return `${Math.round(size / 1_000)} KB`;
  return `${Math.round(size)} B`;
};

const buildFileUrl = (key) => `${S3BaseUrl}${encodeURIComponent(key).replace(/%2F/g, "/")}`;

const getFolderName = (prefix) => {
  const segments = prefix.split("/").filter(Boolean);
  return segments[segments.length - 1] ?? prefix;
};

const DebugView = () => {
  const [currentPrefix, setCurrentPrefix] = useState("");
  const [rootFolders, setRootFolders] = useState([]);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [deletingKey, setDeletingKey] = useState(null);
  const [deletingFolder, setDeletingFolder] = useState(null);
  const [folderPage, setFolderPage] = useState(0);
  const [uploadFolder, setUploadFolder] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const PAGE_SIZE = 7;
  const LIST_SECTION_HEIGHT = PAGE_SIZE * 48 + 40;

  const breadcrumbs = useMemo(() => {
    if (!currentPrefix) return [];
    const trimmed = currentPrefix.endsWith("/") ? currentPrefix.slice(0, -1) : currentPrefix;
    return trimmed.split("/").filter(Boolean);
  }, [currentPrefix]);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError(null);

    ListBucketContents(currentPrefix)
      .then(({ folders = [], files = [] }) => {
        if (ignore) return;
        if (currentPrefix === "") {
          setRootFolders(folders);
        }
        setFiles(files);
      })
      .catch((err) => {
        if (ignore) return;
        setError(err?.message ?? "Failed to load bucket contents");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [currentPrefix]);

  useEffect(() => {
    setFolderPage(0);
  }, [rootFolders.length]);

  const goToBreadcrumb = (index) => {
    if (index === -1) {
      setCurrentPrefix("");
      return;
    }

    const nextPrefix = breadcrumbs.slice(0, index + 1).join("/");
    setCurrentPrefix(nextPrefix ? `${nextPrefix}/` : "");
  };

  const handleDeleteFile = async (key) => {
    if (!window.confirm(`Delete ${key}?`)) return;

    try {
      setDeletingKey(key);
      await DeleteFile(key);
      setFiles((prev) => prev.filter((file) => file.key !== key));
    } catch (err) {
      setError(err?.message ?? "Failed to delete file");
    } finally {
      setDeletingKey(null);
    }
  };

  const handleDownload = (key) => {
    const link = document.createElement("a");
    link.href = buildFileUrl(key);
    link.download = key.split("/").pop() ?? key;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.click();
  };

  const handleDeleteFolder = async (prefix) => {
    if (!window.confirm(`Delete folder ${prefix}? All files inside will be removed.`)) return;

    try {
      setDeletingFolder(prefix);
      await DeleteFolder(prefix);
      setRootFolders((prev) => prev.filter((folder) => folder !== prefix));
      if (currentPrefix === prefix) {
        setCurrentPrefix("");
        setFiles([]);
      }
    } catch (err) {
      setError(err?.message ?? "Failed to delete folder");
    } finally {
      setDeletingFolder(null);
    }
  };

  const handleFileInputChange = (event) => {
    const file = event.target.files?.[0];
    setSelectedFile(file ?? null);
  };

  const handleChooseFile = () => {
    fileInputRef.current?.click();
  };

  const handleUploadImage = async () => {
    const trimmedFolder = uploadFolder.trim();
    if (!trimmedFolder) {
      setError("Enter a folder name for the upload.");
      return;
    }
    const fileToUpload = selectedFile;
    if (!fileToUpload) {
      setError("Choose an image file to upload.");
      return;
    }

    const normalizedFolder = trimmedFolder.replace(/^\/+|\/+$/g, "");
    const uploadKey = `${normalizedFolder}/${fileToUpload.name}`;

    try {
      setUploading(true);
      setError(null);
      const uploadedKey = await UploadFiles(uploadKey, fileToUpload);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setSelectedFile(null);
      const folderKey = `${normalizedFolder}/`;
      if (!normalizedFolder.includes("/")) {
        setRootFolders((prev) => (prev.includes(folderKey) ? prev : prev.concat(folderKey)));
      }
      if (currentPrefix === folderKey) {
        setFiles((prev) =>
          prev.concat({
            key: uploadedKey,
            size: fileToUpload.size ?? 0,
            lastModified: new Date().toISOString(),
          })
        );
      } else {
        setCurrentPrefix(folderKey);
      }
    } catch (err) {
      setError(err?.message ?? "Failed to upload image");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <div>
        <h2>Debug View</h2>
        <p>Browse, download, or delete files stored in the S3 bucket.</p>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleFileInputChange}
      />

      <div
        style={{
          padding: "16px",
          background: "#fff",
          borderRadius: "8px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <label style={{ fontWeight: 600 }}>Folder name</label>
          <input
            type="text"
            value={uploadFolder}
            placeholder="e.g. project-123"
            onChange={(event) => setUploadFolder(event.target.value)}
            style={{
              border: "1px solid #cbd5f5",
              borderRadius: "6px",
              padding: "6px 8px",
              fontSize: "14px",
            }}
          />
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px" }}>
          <button
            type="button"
            onClick={handleChooseFile}
            style={{
              padding: "6px 10px",
              borderRadius: "6px",
              border: "1px solid #cbd5f5",
              background: "#f8fafc",
              cursor: "pointer",
            }}
          >
            Choose Image
          </button>
          <span style={{ color: "#475569" }}>{selectedFile?.name ?? "No file selected"}</span>
        </div>
        <button
          type="button"
          onClick={handleUploadImage}
          disabled={uploading}
          style={{
            padding: "8px 12px",
            borderRadius: "6px",
            border: "none",
            background: uploading ? "#94a3b8" : "#2563eb",
            color: "#fff",
            cursor: uploading ? "not-allowed" : "pointer",
            alignSelf: "flex-start",
          }}
        >
          {uploading ? "Uploading..." : "Upload Image"}
        </button>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
        <strong>Location:</strong>
        <button
          onClick={() => goToBreadcrumb(-1)}
          style={{ background: "none", border: "none", color: "#2563eb", cursor: "pointer" }}
        >
          Root
        </button>
        {breadcrumbs.map((crumb, index) => (
          <Fragment key={`${crumb}-${index}`}>
            <span>/</span>
            <button
              onClick={() => goToBreadcrumb(index)}
              style={{ background: "none", border: "none", color: "#2563eb", cursor: "pointer" }}
            >
              {crumb}
            </button>
          </Fragment>
        ))}
      </div>

      {error && (
        <div style={{ padding: "8px", backgroundColor: "#fee2e2", color: "#b91c1c", borderRadius: "6px" }}>
          {error}
        </div>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "260px 1fr",
          gap: "16px",
          padding: "16px",
          background: "#fff",
          borderRadius: "8px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
          minHeight: "500px",
          maxHeight: "500px",
        }}
      >
        <div
          style={{
            borderRight: "1px solid #e2e8f0",
            paddingRight: "12px",
            overflow: "hidden",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", height: `${LIST_SECTION_HEIGHT}px` }}>
            <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
              {rootFolders.length > 0 && (
                <PaginationControls
                  currentPage={folderPage + 1}
                  totalPages={Math.ceil(rootFolders.length / PAGE_SIZE)}
                  onPrev={() => setFolderPage((prev) => Math.max(prev - 1, 0))}
                  onNext={() =>
                    setFolderPage((prev) =>
                      prev + 1 < Math.ceil(rootFolders.length / PAGE_SIZE) ? prev + 1 : prev
                    )
                  }
                  disabledPrev={folderPage === 0}
                  disabledNext={folderPage + 1 >= Math.ceil(rootFolders.length / PAGE_SIZE)}
                  style={{ marginBottom: "8px" }}
                />
              )}
              <div style={{ flex: 1 }}>
                {loading && !rootFolders.length && currentPrefix === "" ? (
                  <p>Loading folders...</p>
                ) : rootFolders.length ? (
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "4px" }}>
                    {rootFolders.slice(folderPage * PAGE_SIZE, folderPage * PAGE_SIZE + PAGE_SIZE).map((prefix, index) => {
                      const isActive = prefix === currentPrefix;
                      const isEven = index % 2 === 0;
                      return (
                        <li key={prefix}>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "6px",
                              padding: "4px",
                              borderRadius: "6px",
                              border: isActive ? "1px solid #93c5fd" : "1px solid transparent",
                              background: isActive ? "#dbeafe" : isEven ? "#f8fafc" : "#fff",
                            }}
                          >
                            <button
                              onClick={() => {
                                setCurrentPrefix(prefix);
                              }}
                              style={{
                                fontWeight: "bold",
                                flex: 1,
                                textAlign: "left",
                                padding: "4px 6px",
                                borderRadius: "4px",
                                border: "none",
                                background: "transparent",
                                color: "#0f172a",
                                cursor: "pointer",
                              }}
                            >
                              {getFolderName(prefix)}
                            </button>
                            <button
                              onClick={() => handleDeleteFolder(prefix)}
                              disabled={deletingFolder === prefix}
                              style={{
                                padding: "4px 8px",
                                borderRadius: "6px",
                                border: "none",
                                background: "#dc2626",
                                color: "#fff",
                                cursor: deletingFolder === prefix ? "not-allowed" : "pointer",
                              }}
                            >
                              {deletingFolder === prefix ? "Deleting..." : "Delete"}
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p style={{ color: "#64748b" }}>No folders found.</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div style={{ overflow: "hidden" }}>
            {loading && !files.length ? (
              <p>Loading files...</p>
            ) : files.length ? (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px", border: "1px solid #cbd5f5", borderRadius: "6px", overflow: "hidden" }}>
                  <thead>
                    <tr style={{ backgroundColor: "#e2e8f0", borderBottom: "1px solid #cbd5f5" }}>
                      <th style={{ padding: "8px", textAlign: "left" }}>Name</th>
                      <th style={{ padding: "8px", textAlign: "center" }}>Size</th>
                      <th style={{ padding: "8px", textAlign: "center" }}>Last Modified</th>
                      <th style={{ padding: "8px", textAlign: "center" }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {files.map((file, index) => {
                      const isEven = index % 2 === 0;
                      return (
                        <tr key={file.key} style={{ borderBottom: "1px solid #f1f5f9", backgroundColor: isEven ? "#f8fafc" : "#fff" }}>
                          <td style={{ padding: "8px", textAlign: "left" }}>
                            {file.key.replace(currentPrefix, "")}
                          </td>
                          <td style={{ padding: "8px", textAlign: "center" }}>
                            {formatSize(file.size ?? 0)}
                          </td>
                          <td style={{ padding: "8px", textAlign: "center" }}>
                            {file.lastModified ? new Date(file.lastModified).toLocaleString() : "-"}
                          </td>
                          <td
                            style={{
                              padding: "8px",
                              display: "flex",
                              gap: "6px",
                              justifyContent: "center",
                              flexWrap: "wrap",
                            }}
                          >
                            <button
                              onClick={() => handleDownload(file.key)}
                              style={{
                                padding: "4px 8px",
                                borderRadius: "6px",
                                border: "1px solid #cbd5f5",
                                background: "#fff",
                                cursor: "pointer",
                              }}
                            >
                              Download
                            </button>
                            <button
                              onClick={() => handleDeleteFile(file.key)}
                              disabled={deletingKey === file.key}
                              style={{
                                padding: "4px 8px",
                                borderRadius: "6px",
                                border: "none",
                                background: "#dc2626",
                                color: "#fff",
                                cursor: deletingKey === file.key ? "not-allowed" : "pointer",
                              }}
                            >
                              {deletingKey === file.key ? "Deleting..." : "Delete"}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <p style={{ color: "#64748b" }}>No files found.</p>
            )}
          </div>
        </div>
      </div>
  );
};

export default DebugView;
