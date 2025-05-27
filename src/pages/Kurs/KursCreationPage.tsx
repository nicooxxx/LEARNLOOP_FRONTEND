import React, { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { docco } from "react-syntax-highlighter/dist/esm/styles/hljs";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { marked } from "marked";
import DOMPurify from "dompurify";
import { ResizableBox } from "react-resizable";
import "react-resizable/css/styles.css";
import "./LiveMarkDown.css";

export default function LiveMarkdown() {
  const [markdownInput, setMarkdownInput] = useState<string>("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState<
    Array<{ id: string; filename: string; mime: string }>
  >([]);
  const [blobUrls, setBlobUrls] = useState<{ [id: string]: string }>({});

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    uploadedFiles.forEach(async (file) => {
      if (blobUrls[file.id]) return; // schon geladen

      try {
        const res = await fetch(`/api/media/view/${file.id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          console.error("Fehler beim Laden der Datei", file.filename);
          return;
        }

        const blob = await res.blob();
        const objectUrl = URL.createObjectURL(blob);

        setBlobUrls((prev) => ({ ...prev, [file.id]: objectUrl }));
      } catch (err) {
        console.error("Fehler beim Laden der Datei", file.filename, err);
      }
    });

    return () => {
      // Clean up blob URLs
      Object.values(blobUrls).forEach((url) => URL.revokeObjectURL(url));
    };
  }, [uploadedFiles]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    console.log("Token in Frontend:", token); // Logge das Token

    const rawHtml = marked(markdownInput);
    // console.log(rawHtml);
    const sanitizedHtml = DOMPurify.sanitize(rawHtml);

    const payload = {
      title,
      description,
      content: sanitizedHtml,
    };

    // const formData = new FormData();

    // const rawHtml = marked(markdownInput);
    // const sanitizedHtml = DOMPurify.sanitize(rawHtml);

    // formData.append("title", title);
    // formData.append("description", description);
    // formData.append("content", sanitizedHtml);

    try {
      const response = await fetch("api/quiz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        alert("Daten erfolgreich hochgeladen!");
      } else {
        const errorData = await response.json().catch(() => ({}));
        console.error("Fehler beim Hochladen:", errorData);
        alert(
          `Fehler: ${
            errorData?.error || response.statusText || "Unbekannter Fehler"
          }`
        );
      }
    } catch (error) {
      console.error("Fehler beim Upload:", error);
      alert("Serverfehler.");
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const token = localStorage.getItem("token");
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const uploads = Array.from(files).map(async (file) => {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/media/upload", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        console.error("Fehler beim Upload:", await response.json());
        return null;
      }

      const { id } = await response.json();
      return { id, filename: file.name, mime: file.type };
    });

    const uploaded = await Promise.all(uploads);
    setUploadedFiles((prev) => [...prev, ...(uploaded.filter(Boolean) as any)]);
  };

  const handleInsertMarkdown = (file: {
    id: string;
    filename: string;
    mime: string;
  }) => {
    const fileUrl = `/api/media/view/${file.id}`;
    const markdownSnippet = file.mime.startsWith("image/")
      ? `![${file.filename}](${fileUrl})`
      : `[${file.filename}](${fileUrl})`;

    setMarkdownInput((prev) => prev + "\n" + markdownSnippet);
  };

  return (
    <form className="App" onSubmit={handleSubmit}>
      <input
        type="title"
        placeholder="Titel"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="description"
        placeholder="Beschreibung"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input type="file" multiple onChange={handleFileUpload} />

      <div className="file-gallery">
        {uploadedFiles.map((file) => {
          const isImage = file.mime.startsWith("image/");
          const fileUrl = blobUrls[file.id];

          return (
            <div
              key={file.id}
              className="file-item"
              style={{ cursor: "pointer", margin: "10px" }}
              onClick={() => handleInsertMarkdown(file)}
            >
              {isImage && fileUrl ? (
                <img
                  src={fileUrl}
                  alt={file.filename}
                  style={{ width: "100px", borderRadius: "4px" }}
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
            </div>
          );
        })}
      </div>

      <div className="editor-preview-container">
        <div className="wrapper">
          <div className="head">
            <VisibilityIcon />
            MARKDOWN
          </div>
          <textarea
            autoFocus
            className="textarea"
            value={markdownInput}
            onChange={(e) => setMarkdownInput(e.target.value)}
          ></textarea>
        </div>

        <div className="preview">
          <div className="wrapper">
            <div className="head">
              <VisibilityIcon />
              PREVIEW
            </div>
            <div className="preview-content">
              <ReactMarkdown
                components={{
                  code: CodeBlock,
                  img: ({ src = "", alt, title }) => {
                    const fileId = src.split("/").pop(); // extrahiere ID aus /api/media/view/:id
                    const blobUrl = blobUrls[fileId ?? ""];

                    const { width, height } = parseTitleForSize(title ?? "");
                    const [currentSize, setCurrentSize] = useState({
                      width,
                      height,
                    });

                    const handleResizeStop = (
                      _e: React.SyntheticEvent,
                      data: { size: { width: number; height: number } }
                    ) => {
                      setCurrentSize(data.size);

                      // Update Markdown-Input → suche und ersetze die aktuelle Bildzeile
                      setMarkdownInput((prev) => {
                        const lines = prev.split("\n");
                        return lines
                          .map((line) => {
                            if (line.includes(src)) {
                              return `![${alt}](${src} "width=${data.size.width} height=${data.size.height}")`;
                            }
                            return line;
                          })
                          .join("\n");
                      });
                    };

                    return blobUrl ? (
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
                    ) : (
                      <span style={{ color: "red" }}>
                        🔒 Bild nicht verfügbar
                      </span>
                    );
                  },
                  p: ({ node, children }) => {
      // Wenn das <p> nur ein <img> enthält, dann <p> vermeiden
      const isOnlyImage =
        node?.children?.length === 1 &&
        node.children[0].type === "element" &&
        node.children[0].tagName === "img";

      return isOnlyImage ? <>{children}</> : <p>{children}</p>;
    },
                }}
              >
                {markdownInput}
              </ReactMarkdown>
            </div>
          </div>
        </div>
      </div>
      <button type="submit">Send</button>
    </form>
  );
}

// Code-Komponente mit Typisierung und Syntax-Highlighting
type CodeProps = {
  inline?: boolean;
  className?: string;
  children?: React.ReactNode; // ← jetzt optional
  [key: string]: any; // erlaubt zusätzliche Props von react-markdown
};

const CodeBlock = ({ inline, className, children, ...props }: CodeProps) => {
  const match = /language-(\w+)/.exec(className || "");

  return !inline && match ? (
    <SyntaxHighlighter
      style={docco}
      language={match[1]}
      PreTag="div"
      {...props}
    >
      {String(children).replace(/\n$/, "")}
    </SyntaxHighlighter>
  ) : (
    <code className={className} {...props}>
      {children}
    </code>
  );
};

function parseTitleForSize(title: string | undefined) {
  if (!title) return { width: 300, height: 200 };
  const widthMatch = title.match(/width=(\d+)/);
  const heightMatch = title.match(/height=(\d+)/);
  return {
    width: widthMatch ? parseInt(widthMatch[1]) : 300,
    height: heightMatch ? parseInt(heightMatch[1]) : 200,
  };
}
