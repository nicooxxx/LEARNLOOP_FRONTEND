import React, { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { docco } from "react-syntax-highlighter/dist/esm/styles/hljs";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { marked } from "marked";
import DOMPurify from "dompurify";
import rehypeRaw from "rehype-raw";
import { useNavigate } from "react-router-dom";
import "react-resizable/css/styles.css";
import "./KursCreationPage.css";
import Layout from "../../components/Layout";
import remarkGfm from "remark-gfm";

// Neu: ServerImage-Component mit Retry-Logik bei 404
function ServerImage({
    src,
    alt,
    style,
    maxRetries = 5,
    retryDelayMs = 1000,
}: {
    src: string;
    alt: string;
    style?: React.CSSProperties;
    maxRetries?: number;
    retryDelayMs?: number;
}) {
    const [imgSrc, setImgSrc] = useState(src);
    const [retries, setRetries] = useState(0);
    const [isPublished, setIsPublished] = useState(false);

    useEffect(() => {
        setImgSrc(src);
        setRetries(0);
    }, [src]);

    const onError = () => {
        if (retries < maxRetries) {
            setTimeout(() => {
                setImgSrc(`${src}?t=${Date.now()}`); // Cache-Buster
                setRetries((r) => r + 1);
            }, retryDelayMs);
        }
    };

    return <img src={imgSrc} alt={alt} style={style} onError={onError} />;
}

export default function LiveMarkdown() {
    const [markdownInput, setMarkdownInput] = useState<string>("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [uploadedFiles, setUploadedFiles] = useState<
        Array<{ id: string; filename: string; mime: string; blobUrl?: string }>
    >([]);
    const navigate = useNavigate();
    const [showHelp, setShowHelp] = useState(false);

    useEffect(() => {
        const saveDraftBeforeUnload = (e: BeforeUnloadEvent) => {
            // Hier nur asynchronen Upload triggern, falls nötig
            // Vorsicht: Fetch/async in beforeunload hat Einschränkungen
            // Am besten localStorage als Backup nutzen und beim Laden ggf. sync mit Server

            localStorage.setItem(
                "kurs-entwurf",
                JSON.stringify({
                    title,
                    description,
                    markdownInput,
                })
            );

            // Falls du unbedingt serverseitig speichern willst:
            // e.preventDefault();
            // handleSave(false);
            // e.returnValue = "";
        };

        window.addEventListener("beforeunload", saveDraftBeforeUnload);
        return () => {
            window.removeEventListener("beforeunload", saveDraftBeforeUnload);
        };
    }, [title, description, markdownInput]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const token = localStorage.getItem("token");

        const rawHtml = marked(markdownInput);
        const sanitizedHtml = DOMPurify.sanitize(rawHtml);

        const payload = {
            title,
            description,
            content: sanitizedHtml,
        };

        try {
            console.log("Daten die gesendet werden:", payload);

            const response = await fetch("api/course", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                alert("Daten erfolgreich hochgeladen!");
                navigate("/kurse");
            } else {
                const errorData = await response.json().catch(() => ({}));
                alert(
                    `Fehler: ${
                        errorData?.error ||
                        response.statusText ||
                        "Unbekannter Fehler"
                    }`
                );
            }
        } catch (error) {
            console.error("Fehler beim Upload:", error);
            alert("Serverfehler.");
        }
    };

    const handleSave = async (published: boolean) => {
        const token = localStorage.getItem("token");

        const rawHtml = marked(markdownInput);
        const sanitizedHtml = DOMPurify.sanitize(rawHtml);

        const payload = {
            title,
            description,
            content: sanitizedHtml,
            isPublished: published,
        };

        try {
            console.log("Payload wird gesendet:", payload);
            const response = await fetch("api/course", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                alert(
                    published
                        ? "Kurs veröffentlicht!"
                        : "Entwurf wurde gespeichert!"
                );
                if (published) {
                    navigate("/kurse");
                }
            } else {
                const errorData = await response.json().catch(() => ({}));
                alert(
                    `Fehler: ${
                        errorData?.error ||
                        response.statusText ||
                        "Unbekannter Fehler"
                    }`
                );
            }
        } catch (error) {
            console.error("Fehler beim Speichern:", error);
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

            const response = await fetch("api/media/upload", {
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
            ...(uploaded.filter(Boolean) as any),
        ]);
    };

    const handleInsertMarkdown = (file: {
        id: string;
        filename: string;
        mime: string;
    }) => {
        const fileUrl = `/api/media/view/${file.id}`;
        let markdownSnippet;

        if (file.mime.startsWith("image/")) {
            // markdownSnippet = `![${file.filename}](${fileUrl})`;
            markdownSnippet = `<div style="text-align: center;"><img src="${fileUrl}" alt="${file.filename}" style="width: 300px; border-radius: 4px;" /></div>`;
        } else if (file.mime.startsWith("video/")) {
            // Custom Syntax für Videos, z.B. HTML-Tag direkt
            markdownSnippet = `<video controls src="${fileUrl}" style="max-width: 300px;display: block; margin: 0 auto; margin-bottom: 2rem; "></video>`;
        } else {
            markdownSnippet = `[${file.filename}](${fileUrl})`;
        }

        setMarkdownInput((prev) => prev + "\n" + markdownSnippet);
    };

    const [content, setContent] = useState("");

// Ref zum direkten Zugriff auf das Textarea DOM-Element
const textareaRef = useRef<HTMLTextAreaElement>(null);

const makeBold = () => {
  if (!textareaRef.current) return;

  const textarea = textareaRef.current;
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;

  const selectedText = content.substring(start, end);
  const before = content.substring(0, start);
  const after = content.substring(end);

  // Umklammern mit **
  const newText = before + `**${selectedText || "fett" }**` + after;
  setContent(newText);

  // Cursor setzen: direkt hinter die zweite **
  // Wenn kein Text markiert war, Cursor zwischen die ** **
  setTimeout(() => {
    if (selectedText.length === 0) {
      textarea.selectionStart = textarea.selectionEnd = start + 2;
    } else {
      textarea.selectionStart = start;
      textarea.selectionEnd = end + 4; // 2 Sternchen links + 2 rechts
    }
    textarea.focus();
  }, 0);
};


    return (
        <Layout>
            <h2>Kurs erstellen</h2>
            <form className="cours-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Titel"
                    className="input-field-titel"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <textarea
                    placeholder="Beschreibung"
                    className="input-field-titel"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                />
                <div className="file-upload-wrapper">
                    <div
                        className="drag-drop-area"
                        onDragOver={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }}
                        onDrop={(e) => {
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
                        }}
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
                            file.blobUrl || `/api/media/view/${file.id}`;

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
                <div className="editor-preview-grid">
                    <div className="markdown-preview-box">
                        <div className="box-header">
                        EDITOR x MARKDOWN
                            <VisibilityIcon />
                            <>
                            <button onClick={makeBold}>Fett</button>
  </>
                            
                            <div className="help-container">
                                <button
                                    type="button"
                                    className="help-button"
                                    onClick={() => setShowHelp(prev => !prev)}

                                    title="Markdown-Hilfe anzeigen"
                                >
                                    <span className="help-icon">?</span>
                                </button>
                                {showHelp && (
                                    <div className="markdown-help-modal">
                                        <button
                                            className="close-button"
                                            onClick={() => setShowHelp(false)}
                                        >
                                            &times;
                                        </button>
                                        <div className="box-header">
                                            <span className="header-left">
                                                <span className="help-icon">
                                                    ?
                                                </span>
                                                Markdown-Hilfe
                                            </span>
                                        </div>

                                        <p>
                                            Hier sind einige nützliche
                                            Markdown-Formatierungen:
                                        </p>

                                        <h3>Überschriften</h3>
                                        <ul>
                                            <li><h1>#Titel 1</h1></li>
                                            <li><h3>## Titel 2</h3></li>
                                            <li><h4>### Titel 3</h4></li>
                                        </ul>

                                        <h3>Textformatierung</h3>
                                        <ul>
                                            <li>
                                                <code>**fett**</code>
                                            </li>
                                            <li>
                                                <code>*kursiv*</code>
                                            </li>
                                            <li>
                                                <code>+/- liste</code>
                                            </li>
                                        </ul>

                                        <h3>Links & Bilder</h3>
                                        <ul>
                                            <li>
                                                <code>
                                                    [Linktext](https://example.com)
                                                </code>
                                            </li>
                                        </ul>

                                        <h3>Anderes</h3>
                                        <ul>
                                            <li>
                                                <code>
                                                    Liste -/+
                                                </code>
                                            </li>
                                            <li>
                                                <code>
                                                    Einzug &lt; &gt;
                                                </code>
                                            </li>
                                        </ul>
                                        <h3>Code</h3>
                                        <ul>
                                            <li>
                                                <code>`Inline-Code`</code>
                                            </li>
                                            <li>
                                                <pre>
                                                    {` \`\`\`js
console.log("Hallo Welt");
\`\`\``}
                                                </pre>
                                            </li>
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>
                        <textarea
                            autoFocus
                            className="markdown-textarea"
                            placeholder="Gib Hier dein Text ein"
                            value={markdownInput}
                            onChange={(e) => setMarkdownInput(e.target.value)}
                        ></textarea>
                    </div>

                    <div className="markdown-preview-box">
                        <div className="box-header">
                            <VisibilityIcon />
                            PREVIEW
                        </div>
                        <div className="preview-content">
                            <ReactMarkdown
                                rehypePlugins={[rehypeRaw]} // erlaubt HTML im Markdown
                                components={{
                                    code: CodeBlock,

                                    img: ({ src = "", alt }) => {
                                        const isVideo =
                                            /\.(mp4|webm|ogg)$/i.test(src);

                                        if (isVideo) {
                                            return (
                                                <video
                                                    key={src}
                                                    src={src}
                                                    style={{
                                                        width: "300px",
                                                        borderRadius: "4px",
                                                    }}
                                                    controls
                                                    preload="metadata"
                                                />
                                            );
                                        }

                                        return (
                                            <ServerImage
                                                src={src}
                                                alt={alt ?? ""}
                                                style={{
                                                    width: "300px",
                                                    borderRadius: "4px",
                                                    textAlign: "center",
                                                }}
                                            />
                                        );
                                    },
                                    p: ({ node, children }) => {
                                        const isImageOnly =
                                            node?.children?.length === 1 &&
                                            node.children[0].type ===
                                                "element" &&
                                            node.children[0].tagName === "img";

                                        return isImageOnly ? (
                                            <>{children}</>
                                        ) : (
                                            <p>{children}</p>
                                        );
                                    },
                                }}
                            >
                                {markdownInput}
                            </ReactMarkdown>
                        </div>
                    </div>
                </div>
                <div className="button-group">
                    <button
                        type="button"
                        onClick={() => handleSave(false)}
                        className="file-upload-label draft-button"
                    >
                        Entwurf speichern
                    </button>
                    <button
                        type="button"
                        onClick={() => handleSave(true)}
                        className="file-upload-label publish-button"
                    >
                        Veröffentlichen
                    </button>
                </div>
                <button type="submit" className="file-upload-label send-button">
                    Send
                </button>
            </form>
        </Layout>
    );
}

// Syntax-Highlighting für Codeblöcke
type CodeProps = {
    inline?: boolean;
    className?: string;
    children?: React.ReactNode;
    [key: string]: any;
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
