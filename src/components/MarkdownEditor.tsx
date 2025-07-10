import React, { useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { docco } from "react-syntax-highlighter/dist/esm/styles/hljs";
import ServerImage from "./ServerImage";

type Props = {
    markdownInput: string;
    setMarkdownInput: (value: string) => void;
};

export default function MarkdownEditor({ markdownInput, setMarkdownInput }: Props) {
    const [showHelp, setShowHelp] = useState(false);
	

// Ref zum direkten Zugriff auf das Textarea DOM-Element
const textareaRef = useRef<HTMLTextAreaElement>(null);

const makeBold = () => {
  if (!textareaRef.current) return;

  const textarea = textareaRef.current;
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;

  const selectedText = markdownInput.substring(start, end);
  const before = markdownInput.substring(0, start);
  const after = markdownInput.substring(end);

  // Umklammern mit **
  const newText = before + `**${selectedText || "fett" }**` + after;
  setMarkdownInput(newText);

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
return(<div className="editor-preview-grid">
    <div className="markdown-preview-box">
        <div className="box-header">
            EDITOR x MARKDOWN
            <VisibilityIcon />
            {/* <>
                <button onClick={makeBold}>Fett</button>
            </> */}
            <div className="help-container">
                <button
                    type="button"
                    className="help-button"
                    onClick={() => setShowHelp((prev) => !prev)}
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
                                <span className="help-icon">?</span>
                                Markdown-Hilfe
                            </span>
                        </div>

                        <p>
                            Hier sind einige nützliche Markdown-Formatierungen:
                        </p>

                        <h3>Überschriften</h3>
                        <ul>
                            <li>
                                <h1>#Titel 1</h1>
                            </li>
                            <li>
                                <h3>## Titel 2</h3>
                            </li>
                            <li>
                                <h4>### Titel 3</h4>
                            </li>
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
                                <code>[Linktext](https://example.com)</code>
                            </li>
                        </ul>

                        <h3>Anderes</h3>
                        <ul>
                            <li>
                                <code>Liste -/+</code>
                            </li>
                            <li>
                                <code>Einzug &lt; &gt;</code>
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
                        const isVideo = /\.(mp4|webm|ogg)$/i.test(src);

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
                            node.children[0].type === "element" &&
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
)};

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