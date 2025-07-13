import React from "react";
import ImagePreview from "./ImagePreview";
import { API_BASE_URL } from "../apiBaseUrl";

export interface MediaObject {
  _id: string;
  contentType: string;
  filename?: string;
}

export interface MediaRendererProps {
  coverImage?: string;
  coverFilename?: string;
  media?: MediaObject;
  imageClassName?: string;
  imageStyle?: React.CSSProperties;
  videoClassName?: string;
}

export default function MediaRenderer({
  coverImage,
  coverFilename,
  media,
  imageClassName,
  imageStyle,
  videoClassName,
}: MediaRendererProps) {
  // Zuerst das Cover-Bild
  if (coverImage) {
    return (
      <div className="cover-preview" style={{ marginBottom: 16 }}>
        <ImagePreview
          srcEncoded={coverImage}
          filenameEncoded={coverFilename}
          className={imageClassName}
          style={imageStyle}
        />
      </div>
    );
  }

  // Fallback: media-Objekt (Video oder Bild)
  if (media?._id) {
    const url = `${API_BASE_URL}/media/view/${media._id}`;
    if (media.contentType.startsWith("video/")) {
      return (
        <video controls className={videoClassName} style={{ maxWidth: "100%" }}>
          <source src={url} type={media.contentType} />
          Dein Browser unterstützt dieses Videoformat nicht.
        </video>
      );
    } else {
      return (
        <ImagePreview
          srcEncoded={url}
          filenameEncoded={media.filename}
          className={imageClassName}
          style={imageStyle}
        />
      );
    }
  }

  return null;
}
