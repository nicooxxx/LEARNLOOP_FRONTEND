import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { docco } from "react-syntax-highlighter/dist/esm/styles/hljs";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { marked } from "marked";
import DOMPurify from "dompurify";
import "./LiveMarkDown.css";

export default function LiveMarkdown() {
  const [markdownInput, setMarkdownInput] = useState<string>("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    console.log("Token in Frontend:", token); // Logge das Token

    const rawHtml = marked(markdownInput);
    console.log(rawHtml);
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
              <ReactMarkdown components={{ code: CodeBlock }}>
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
