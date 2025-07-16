import React from "react";
import { API_BASE_URL } from "../apiBaseUrl";

/** Hilfsfunktion zum Decodieren von HTML-Entities */
function decodeHtml(html: string) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

export interface ImagePreviewProps {
  /** URL-String eventuell mit HTML-Entities, z. B. "&#x2F;api&#x2F;media&#x2F;…"/"api/media/view/…" */
  srcEncoded?: string;
  filenameEncoded?: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function ImagePreview({
  srcEncoded,
  filenameEncoded = "",
  className,
  style,
}: ImagePreviewProps) {
  if (!srcEncoded) return null;
  // 1) HTML-Entities decodieren
  const raw = decodeHtml(srcEncoded).trim();
  
  // 2) Führende Slashes entfernen
  const stripped = raw.replace(/^\/+/, "");

  // 3) Absolute / Relativ unterscheiden
  const finalUrl = stripped.match(/^https?:\/\//i) ? stripped : `${API_BASE_URL}/${stripped}`;

  const altText = filenameEncoded ? decodeHtml(filenameEncoded) : "";

  return (
    <img
      src={finalUrl}
      alt={altText}
      className={className}
      style={style}
      onError={(e) => {
        console.error("ImagePreview: Bild konnte nicht geladen werden:", finalUrl);
        (e.currentTarget as HTMLImageElement).style.display = "none";
      }}
    />
  );
}
