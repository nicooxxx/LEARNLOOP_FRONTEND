// ResizableImage.tsx
import React, { useState } from "react";
import { ResizableBox } from "react-resizable";
import "react-resizable/css/styles.css";

type ResizableImageProps = {
  src: string;
  alt?: string;
  title?: string;
  blobUrl: string;
  onResize?: (width: number, height: number) => void;
};

export default function ResizableImage({
  src,
  alt,
  title,
  blobUrl,
  onResize,
}: ResizableImageProps) {
  const { width, height } = parseTitleForSize(title ?? "");
  const [currentSize, setCurrentSize] = useState({ width, height });

  const handleResizeStop = (
    _e: React.SyntheticEvent,
    data: { size: { width: number; height: number } }
  ) => {
    setCurrentSize(data.size);
    onResize?.(data.size.width, data.size.height);
  };

  return (
    <ResizableBox
      width={currentSize.width}
      height={currentSize.height}
      lockAspectRatio
      resizeHandles={["se"]}
      minConstraints={[100, 100]}
      maxConstraints={[1000, 1000]}
      onResizeStop={handleResizeStop}
    >
      <img
        src={blobUrl}
        alt={alt}
        style={{
          maxWidth: "100%",
          height: "100%",
          objectFit: "contain",
          display: "block",
        }}
      />
    </ResizableBox>
  );
}

function parseTitleForSize(title: string | undefined) {
  if (!title) return { width: 300, height: 200 };
  const widthMatch = title.match(/width=(\d+)/);
  const heightMatch = title.match(/height=(\d+)/);
  return {
    width: widthMatch ? parseInt(widthMatch[1]) : 300,
    height: heightMatch ? parseInt(heightMatch[1]) : 200,
  };
}
