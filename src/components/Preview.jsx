import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'

/**
 * Custom code renderer — uses react-syntax-highlighter for fenced code blocks,
 * and a simple styled <code> for inline code.
 *
 * The `inline` prop tells us whether it's a fenced block or inline snippet.
 */
function CodeBlock({ node, inline, className, children, ...props }) {
  const language = /language-(\w+)/.exec(className || '')?.[1]

  if (!inline && language) {
    return (
      <SyntaxHighlighter
        style={vscDarkPlus}
        language={language}
        PreTag="div"
        customStyle={{ margin: 0, borderRadius: 0 }}
        {...props}
      >
        {String(children).replace(/\n$/, '')}
      </SyntaxHighlighter>
    )
  }

  // Fenced block without a language tag — still render as block
  if (!inline) {
    return (
      <SyntaxHighlighter
        style={vscDarkPlus}
        PreTag="div"
        customStyle={{ margin: 0, borderRadius: 0 }}
        {...props}
      >
        {String(children).replace(/\n$/, '')}
      </SyntaxHighlighter>
    )
  }

  return <code className={className} {...props}>{children}</code>
}

const COMPONENTS = {
  code: CodeBlock,
  // Open external links in new tab
  a: ({ href, children, ...props }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  ),
}

/**
 * Live markdown preview pane.
 */
export default function Preview({ content }) {
  return (
    <div className="h-full overflow-y-auto bg-white">
      {content.trim() ? (
        <div className="markdown-preview">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={COMPONENTS}>
            {content}
          </ReactMarkdown>
        </div>
      ) : (
        <div className="flex items-center justify-center h-full text-gray-300 text-sm">
          Start typing to see the preview…
        </div>
      )}
    </div>
  )
}
