// src/components/CoverImageUploader.tsx
import React, { useRef, useState, useEffect } from "react";
import { API_BASE_URL } from "../apiBaseUrl";

interface CoverImageUploaderProps {
    /** Wert ist später z.B. "${API_BASE_URL}media/view/686eb3d0bd7957b74df158d3" */
    value: string;
    onChange: (value: string) => void;
}

export default function CoverImageUploader({
    value,
    onChange,
}: CoverImageUploaderProps) {
    const [uploading, setUploading] = useState(false);
	// loake Preview
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [previewMime, setPreviewMime] = useState<string | null>(null);
	const [previewName, setPreviewName] = useState<string>("");
	// Server Daten Upload
	const [serverUrl, setServerUrl] = useState<string>("");
	const [serverMime, setServerMime] = useState<string | null>(null);
	const [serverName, setServerName] = useState<string>("");
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // lokale Vorschau
        const localBlobUrl = URL.createObjectURL(file);
        setPreviewUrl(localBlobUrl);
        setPreviewMime(file.type);
		setPreviewName(file.name);

        setUploading(true);
        try {
            const token = localStorage.getItem("token") || "";
            const formData = new FormData();
            formData.append("file", file);

            // Upload an Media-Endpoint
            const response = await fetch(`${API_BASE_URL}/media/upload`, {
                method: "POST",
                headers: { Authorization: `Bearer ${token}` },
                body: formData,
            });	

            if (!response.ok) {
                const errText = await response.text();
                throw new Error(errText || `Status ${response.status}`);
            }

            const data = await response.json() as {
				id: string;
				filename: string;
				mime: string;
			};
            if (!data.id) {
                throw new Error( response.statusText);
            }

            // finale Server-URL zurückgeben
            const url = `${API_BASE_URL}/media/view/${data.id}`;
            setPreviewUrl(url);
            setPreviewMime(data.mime);
			onChange(url);

			// setPreviewUrl(null);
            // setPreviewMime(null);

        } catch (err: any) {
            console.error("Upload-Fehler:", err);
            alert("Upload fehlgeschlagen: " + err.message);
            // falls Upload fehlschlägt, lokale Vorschau entfernen
            setPreviewUrl(null);
            setPreviewMime(null);
        } finally {
            setUploading(false);
        }
    };

    // Falls value geleert wird, Preview ebenfalls zurücksetzen
    useEffect(() => {
        if (!value) {
			setServerUrl("");
      		setServerMime(null);
            setPreviewUrl(null);
            setPreviewMime(null);
        }
    }, [value]);

    // Entscheide, welche URL
    const displayUrl = previewUrl || serverUrl || value;
	const displayMime = previewMime || serverMime || "";
	const displayName = previewUrl ? previewName : serverUrl ? serverName : "";
    // Entscheide, ob Video oder Bild
    // const isVideo = displayMime.startsWith("video/");
	const isVideo =
  displayMime.startsWith("video/") ||
  /\.mp4$/i.test(displayUrl) ||
  /\.mp4$/i.test(previewName);

  console.log(
	"Mime: " + displayMime,
	"Video: " +  isVideo,
	"Preview: " + previewUrl, 
	"Server: " + serverUrl,
	"PreviewMime: " + previewMime,
	"displayName: " + displayName, "displayName: " + previewName,
	)

    return (
        <div>
            <button
                type="button"
                className="button-add"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
            >
                {uploading ? "Hochladen…" : "Cover-Bild wählen"}
            </button>

            <input
                ref={fileInputRef}
                type="file"
                accept="image/*, video/*"
                style={{ display: "none" }}
                onChange={handleFileChange}
            />

            {displayUrl && (
                <div className="cover-preview" style={{ marginTop: 12 }}>
                    {isVideo ? (
                        <video
                            src={displayUrl}
                            controls
                            style={{
                                maxWidth: 250,
                                borderRadius: 4,
                                display: "block",
                            }}
                            onError={(e) => {
                                console.error(
                                    "Video konnte nicht geladen werden:",
                                    displayUrl
                                );
                                setPreviewUrl(null);
                                setPreviewMime(null);
                            }}
                        />
                    ) : (
                        <img
                            src={displayUrl}
                            alt={
                                fileInputRef.current?.files?.[0]?.name ||
                                "Cover Preview"
                            }
                            style={{
                                maxWidth: 250,
                                borderRadius: 4,
                                display: "block",
                            }}
                            onError={(e) => {
                                console.error(
                                    "Bild konnte nicht geladen werden:",
                                    displayUrl
                                );
                                setPreviewUrl(null);
                                setPreviewMime(null);
                            }}
                        />
                    )}

                    <button
                        type="button"
                        className="button-add"
                        onClick={() => onChange("")}
                        style={{ marginTop: 8 }}
                    >
                        Entfernen
                    </button>
                </div>
            )}
        </div>
    );
}
