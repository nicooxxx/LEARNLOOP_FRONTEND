// KursCreationPage.tsx
import React, { useEffect, useState } from "react";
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

function ServerImage({ src, alt, style }: { src: string; alt: string; style?: React.CSSProperties }) {
  return <img src={src} alt={alt} style={style} onError={(e) => (e.currentTarget.src = "/default-avatar.png")} />;
}

export default function KursCreationPage() {
  const [markdownInput, setMarkdownInput] = useState<string>("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [quizId, setQuizId] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([]);
  const [showHelp, setShowHelp] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const rawHtml = marked(markdownInput);
    const sanitizedHtml = DOMPurify.sanitize(rawHtml);

    const payload = { title, description, content: sanitizedHtml, quizId };

    try {
      const response = await fetch("/api/course", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        alert("Kurs erfolgreich gespeichert!");
        navigate("/kurs-list");
      } else {
        const errorData = await response.json().catch(() => ({}));
        alert(errorData?.error || "Fehler beim Speichern");
      }
    } catch (error) {
      alert("Serverfehler");
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const token = localStorage.getItem("token");
    const files = e.target.files;
    if (!files) return;

    const uploads = Array.from(files).map(async (file) => {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/media/upload", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      if (!res.ok) return null;
      const { id } = await res.json();
      return {
        id,
        filename: file.name,
        mime: file.type,
        blobUrl: URL.createObjectURL(file),
      };
    });

    const uploaded = await Promise.all(uploads);
    setUploadedFiles((prev) => [...prev, ...(uploaded.filter(Boolean) as any)]);
  };

  const handleInsertMarkdown = (file: any) => {
    const url = `/api/media/view/${file.id}`;
    const snippet = file.mime.startsWith("image/")
      ? `<div style=\"text-align: center;\"><img src=\"${url}\" alt=\"${file.filename}\" style=\"width: 300px; border-radius: 4px;\" /></div>`
      : file.mime.startsWith("video/")
      ? `<video controls src=\"${url}\" style=\"max-width: 100%;\"></video>`
      : `[${file.filename}](${url})`;
    setMarkdownInput((prev) => prev + "\n" + snippet);
  };

  return (
    <Layout>
      <form className="course-form" onSubmit={handleSubmit}>
        <h1 className="course-title">Kurs erstellen</h1>
        <input className="input-field" type="text" placeholder="Titel" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea className="input-field description" placeholder="Beschreibung" value={description} onChange={(e) => setDescription(e.target.value)} />

        <div className="file-upload-wrapper">
          <label className="file-upload-label" htmlFor="file-upload">Dateien auswählen</label>
          <input className="file-input-hidden" type="file" id="file-upload" multiple onChange={handleFileUpload} />
          <span className="file-upload-info">{uploadedFiles.length === 0 ? "Keine ausgewählt" : `${uploadedFiles.length} Dateien`}</span>
        </div>

        <div className="editor-preview-grid">
          <div className="markdown-preview-box">
            <div className="box-header">
              <div className="header-left">
                <VisibilityIcon />
                <span>Markdown</span>
              </div>
            <button type="button" className="help-button" onClick={() => setShowHelp(true)}>
              <span className="help-icon">?</span>
            </button>
            </div>

            {showHelp && (
              <div className="markdown-help-modal">
                <button className="close-button" onClick={() => setShowHelp(false)}>×</button>
                  <h3>Überschriften</h3>
                  <ul><li># Überschrift 1</li><li>## Überschrift 2</li><li>### Überschrift 3</li></ul>
                  <h3>Textformatierung</h3>
                  <ul><li><b>Fett</b>: **Text**</li><li><i>Kursiv</i>: *Text*</li><li><s>Durchgestrichen</s>: ~~Text~~</li></ul>
                  <h3>Listen</h3>
                  <ul><li>- Punkt</li><li>1. Punkt</li></ul>
                  <h3>Links</h3>
                  <p>[Linktext](https://example.com)</p>
                  <h3>Bilder</h3>
                  <p>![Alttext](https://bild.de)</p>
                  <h3>Code</h3>
                  <p>`inline` oder ```mehrzeilig```</p>
                </div>
              )}

              <textarea
                className="textarea"
                value={markdownInput}
                onChange={(e) => setMarkdownInput(e.target.value)}
              ></textarea>
            </div>
          <div className="markdown-preview-box">
            <div className="box-header">
              <div className="header-left">
                <VisibilityIcon />
                <span>Preview</span>
              </div>
            </div>

            <div className="preview-content">
              <ReactMarkdown rehypePlugins={[rehypeRaw]} components={{
                code: CodeBlock,
                img: ({ src = "", alt }) => /\.(mp4|webm|ogg)$/i.test(src)
                  ? <video src={src} style={{ width: "300px", borderRadius: "4px" }} controls preload="metadata" />
                  : <ServerImage src={src} alt={alt ?? ""} style={{ width: "300px", borderRadius: "4px" }} />,
                p: ({ node, children }) =>
                  node?.children?.length === 1 && node.children[0].type === "element" && node.children[0].tagName === "img"
                    ? <>{children}</>
                    : <p>{children}</p>,
              }}>{markdownInput}</ReactMarkdown>
            </div>
          </div>
        </div>

        <h2 className="course-subtitle">Verknüpfte Quizze angeben</h2>
        <input className="input-field" type="text" placeholder="Quiz ID einfügen" value={quizId} onChange={(e) => setQuizId(e.target.value)} />
        <button type="submit" className="submit-button">Kurs speichern</button>
      </form>
    </Layout>
  );
}

const CodeBlock = ({ inline, className, children, ...props }: any) => {
  const match = /language-(\w+)/.exec(className || "");
  return !inline && match ? (
    <SyntaxHighlighter style={docco} language={match[1]} PreTag="div" {...props}>
      {String(children).replace(/\n$/, "")}
    </SyntaxHighlighter>
  ) : (
    <code className={className} {...props}>{children}</code>
  );
};
