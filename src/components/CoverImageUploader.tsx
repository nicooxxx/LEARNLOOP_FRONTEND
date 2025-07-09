// src/components/CoverImageUploader.tsx
import React, { useRef, useState } from "react";

interface CoverImageUploaderProps {
  /** Wert ist später z.B. "/api/media/view/686eb3d0bd7957b74df158d3" */
  value: string;
  onChange: (value: string) => void;
}

export default function CoverImageUploader({
  value,
  onChange,
}: CoverImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 1) lokale Vorschau
    const localBlobUrl = URL.createObjectURL(file);
    setPreviewUrl(localBlobUrl);

    setUploading(true);
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("file", file);

      // 2) Upload an Deinen GridFS-Endpoint
      const response = await fetch(`/api/media/upload`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await response.json();
      if (!response.ok || !data.id) {
        throw new Error(data.error || response.statusText);
      }

      // 3) finale Server-URL zurückgeben (ab jetzt nutzt value diese)
      const serverUrl = `/api/media/view/${data.id}`;
      onChange(serverUrl);
    } catch (err: any) {
      console.error("Upload-Fehler:", err);
      alert("Upload fehlgeschlagen: " + err.message);
      // falls Upload fehlschlägt, entferne auch die lokale Vorschau
      setPreviewUrl(null);
    } finally {
      setUploading(false);
    }
  };

  // Falls value geleert wird (Cover entfernt), Preview ebenfalls zurücksetzen
  React.useEffect(() => {
    if (!value) {
      setPreviewUrl(null);
    }
  }, [value]);

  return (
    <div>
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        disabled={uploading}
      >
        {uploading ? "Hochladen…" : "Cover-Bild wählen"}
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />

      {(previewUrl || value) && (
        <div className="cover-preview" style={{ marginTop: 12 }}>
          <img
            src={previewUrl ?? value}
            alt="Cover Preview"
            style={{ maxWidth: 250, borderRadius: 4, display: "block" }}
            onError={(e) => {
              console.error(
                "Preview-Fehler für",
                previewUrl ?? value
              );
              setPreviewUrl(null);
            }}
          />
          <button
            type="button"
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
