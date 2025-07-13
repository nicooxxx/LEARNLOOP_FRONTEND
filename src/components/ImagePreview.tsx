import React from "react";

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

  // 1) Entities decodieren
  const raw = decodeHtml(srcEncoded);
  // 2) führenden Slash sicherstellen
  const normalized = raw.startsWith("/") ? raw : `/${raw}`;

  const rawName = filenameEncoded ? decodeHtml(filenameEncoded) : "";
  const altText = rawName || ""; // Fallback: leerer Alt-Text statt URL

  return (
    <img
      src={normalized}
      alt={altText}
      className={className}
      style={style}
      onError={(e) => {
        console.error("ImagePreview: Bild konnte nicht geladen werden:", normalized);
        (e.currentTarget as HTMLImageElement).style.display = "none";
      }}
    />
  );
}
