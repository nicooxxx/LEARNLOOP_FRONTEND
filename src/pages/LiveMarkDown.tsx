import React, { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { docco } from 'react-syntax-highlighter/dist/esm/styles/hljs'
import VisibilityIcon from '@material-ui/icons/Visibility'
import './LiveMarkDown.css';

export default function LiveMarkdown() {
  const [markdownInput, setMarkdownInput] = useState<string>('')

  return (
    <div className="App">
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
      <div className="wrapper">
        <div className="head">
          <VisibilityIcon />
          PREVIEW 
        </div>
        <ReactMarkdown
          components={{
            code: CodeBlock,
          }}
        >
          {markdownInput}
        </ReactMarkdown>
      </div>
    </div>
  )
}

// Code-Komponente mit Typisierung und Syntax-Highlighting
type CodeProps = {
	inline?: boolean;
	className?: string;
	children?: React.ReactNode; // ← jetzt optional
	[key: string]: any; // erlaubt zusätzliche Props von react-markdown
};
  
const CodeBlock = ({ inline, className, children, ...props }: CodeProps) => {
  const match = /language-(\w+)/.exec(className || '')

  return !inline && match ? (
    <SyntaxHighlighter
      style={docco}
      language={match[1]}
      PreTag="div"
      {...props}
    >
      {String(children).replace(/\n$/, '')}
    </SyntaxHighlighter>
  ) : (
    <code className={className} {...props}>
      {children}
    </code>
  )
}
