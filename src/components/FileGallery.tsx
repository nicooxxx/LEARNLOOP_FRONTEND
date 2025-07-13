import React, { useState } from "react";
import { API_BASE_URL } from "../apiBaseUrl";

type UploadedFile = {
    id: string;
    filename: string;
    mime: string;
    blobUrl?: string;
};

type Props = {
    onInsertMarkdown: (markdown: string) => void;
};

export default function FileUploadWithGallery({ onInsertMarkdown }: Props) {
const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);


    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const token = localStorage.getItem("token");
        const files = e.target.files;
        if (!files || files.length === 0) return;

        const uploads = Array.from(files).map(async (file) => {
            const formData = new FormData();
            formData.append("file", file);

            const response = await fetch(`${API_BASE_URL}/media/upload`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            });

            if (!response.ok) {
                const errorMsg = await response.text();
                console.error("Fehler beim Upload:" + errorMsg);
                return null;
            }

            const { id } = await response.json();
            const blobUrl = URL.createObjectURL(file);

            return { id, filename: file.name, mime: file.type, blobUrl };
        });

        const uploaded = await Promise.all(uploads);
        setUploadedFiles((prev) => [
            ...prev,
            ...(uploaded.filter(Boolean) as UploadedFile[]),
        ]);
    };

    const handleInsertMarkdown = (file: UploadedFile) => {
        const fileUrl = `${API_BASE_URL}/media/view/${file.id}`;
        let markdownSnippet;

        if (file.mime.startsWith("image/")) {
            markdownSnippet = `<div style="text-align: center;"><img src="${fileUrl}" alt="${file.filename}" style="width: 300px; border-radius: 4px;" /></div>`;
        } else if (file.mime.startsWith("video/")) {
            markdownSnippet = `<video controls src="${fileUrl}" style="max-width: 300px; display: block; margin: 0 auto; margin-bottom: 2rem;"></video>`;
        } else {
            markdownSnippet = `[${file.filename}](${fileUrl})`;
        }

        onInsertMarkdown(markdownSnippet);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();

        const dt = e.dataTransfer;
        const files = dt?.files;
        if (files?.length) {
            const fileInputEvent = {
                target: { files },
            } as unknown as React.ChangeEvent<HTMLInputElement>;

            handleFileUpload(fileInputEvent);
        }
    };

    return (
        <>
            <div className="file-upload-wrapper">
                <div
                    className="drag-drop-area"
                    onDragOver={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                    }}
                    onDrop={handleDrop}
                    
                >
                    Dateien hierher ziehen und ablegen
                </div>
                <label htmlFor="file-upload" className="file-upload-label">
                    Datei auswählen
                </label>
                <input
                    id="file-upload"
                    type="file"
                    multiple
                    onChange={handleFileUpload}
                    className="file-input-hidden"
                />
            </div>

            <div className="file-gallery">
                {uploadedFiles.map((file) => {
                    const isImage = file.mime.startsWith("image/");
                    const isVideo = file.mime.startsWith("video/");
                    const fileUrl =
                        file.blobUrl || `${API_BASE_URL}/media/view/${file.id}`;

                    return (
                        <div
                            key={file.id}
                            className="file-item"
                            style={{ cursor: "pointer", margin: "10px" }}
                            onClick={() => handleInsertMarkdown(file)}

                        >
                            {isImage ? (
                                <img
                                    src={fileUrl}
                                    alt={file.filename}
                                    style={{
                                        width: "100px",
                                        borderRadius: "4px",
                                    }}
                                />
                            ) : isVideo ? (
                                <video
                                    src={fileUrl}
                                    style={{
                                        width: "100px",
                                        maxHeight: "100px",
                                        borderRadius: "4px",
                                    }}
                                    muted
                                    loop
                                    playsInline
                                />
                            ) : (
                                <div
                                    style={{
                                        width: "100px",
                                        height: "80px",
                                        border: "1px solid gray",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        borderRadius: "4px",
                                    }}
                                >
                                    📄 {file.filename}
                                </div>
                            )}
                            {/* Dateiname oder Alt-Text */}
                            <div
                                style={{
                                    fontSize: "12px",
                                    marginTop: "4px",
                                    wordBreak: "break-word",
                                    color: "#555",
                                }}
                            >
                                {file.filename}
                            </div>
                        </div>
                    );
                })}
            </div>
        </>
    );
}
