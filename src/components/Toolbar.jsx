import { useState } from 'react'

const TOOLS = [
  { group: 'format', items: [
    { label: 'H1', title: 'Heading 1 (Ctrl+1)',   action: 'line', value: '# '  },
    { label: 'H2', title: 'Heading 2 (Ctrl+2)',   action: 'line', value: '## ' },
    { label: 'H3', title: 'Heading 3',             action: 'line', value: '### '},
  ]},
  { group: 'inline', items: [
    { icon: 'B',   title: 'Bold (Ctrl+B)',          action: 'wrap', before: '**',  after: '**',  placeholder: 'bold text', style: 'font-bold' },
    { icon: 'I',   title: 'Italic (Ctrl+I)',        action: 'wrap', before: '_',   after: '_',   placeholder: 'italic text', style: 'italic' },
    { icon: 'S',   title: 'Strikethrough',          action: 'wrap', before: '~~',  after: '~~',  placeholder: 'strikethrough' },
    { icon: '`',   title: 'Inline code (Ctrl+`)',   action: 'wrap', before: '`',   after: '`',   placeholder: 'code', style: 'font-mono text-xs' },
  ]},
  { group: 'block', items: [
    { icon: '"',   title: 'Blockquote',             action: 'line', value: '> '  },
    { icon: '—',   title: 'Horizontal rule',        action: 'insert', value: '\n---\n' },
  ]},
  { group: 'lists', items: [
    { icon: '≡',   title: 'Unordered list',         action: 'line', value: '- '  },
    { icon: '1.',  title: 'Ordered list',           action: 'line', value: '1. ' },
    { icon: '☐',   title: 'Task list',              action: 'line', value: '- [ ] ' },
  ]},
  { group: 'insert', items: [
    { icon: '🔗',  title: 'Link (Ctrl+K)',           action: 'wrap', before: '[', after: '](url)', placeholder: 'link text' },
    { icon: '📷',  title: 'Image',                  action: 'wrap', before: '![', after: '](url)', placeholder: 'alt text' },
    { icon: '{}',  title: 'Code block',             action: 'insert', value: '```js\n\n```' },
    { icon: '⊞',  title: 'Table',                  action: 'insert', value: '| Column 1 | Column 2 |\n|----------|----------|\n| Cell 1   | Cell 2   |\n' },
  ]},
]

/**
 * Toolbar with formatting buttons and view mode toggle.
 */
export default function Toolbar({ onAction, viewMode, onViewMode, onExport, onCopy, saved }) {
  const [copyDone, setCopyDone] = useState(false)

  const handleCopy = () => {
    onCopy()
    setCopyDone(true)
    setTimeout(() => setCopyDone(false), 1600)
  }

  const handleTool = (tool) => {
    if (tool.action === 'wrap')   onAction('wrap',   tool.before, tool.after, tool.placeholder)
    if (tool.action === 'line')   onAction('line',   tool.value)
    if (tool.action === 'insert') onAction('insert', tool.value)
  }

  return (
    <div className="flex items-center gap-0.5 px-3 h-11 border-b border-editor-border bg-editor-surface flex-shrink-0 overflow-x-auto">

      {/* Formatting groups */}
      {TOOLS.map((group, gi) => (
        <div key={gi} className="flex items-center gap-0.5 pr-2 mr-1.5 border-r border-editor-border last:border-0 last:mr-0 last:pr-0">
          {group.items.map((tool, ti) => (
            <button
              key={ti}
              title={tool.title}
              onClick={() => handleTool(tool)}
              className={`min-w-[28px] h-7 px-1.5 rounded text-xs hover:bg-editor-border transition-colors text-editor-text flex items-center justify-center ${tool.style || ''}`}
            >
              {tool.icon || tool.label}
            </button>
          ))}
        </div>
      ))}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Saved indicator */}
      <span className="text-[10px] text-editor-muted mr-3 font-mono hidden sm:block">
        {saved ? '✓ saved' : '•••'}
      </span>

      {/* View mode */}
      <div className="flex items-center bg-editor-bg rounded-lg p-0.5 mr-2">
        {[
          { mode: 'split',   label: '⬜⬜', title: 'Split view'   },
          { mode: 'editor',  label: '✏️',   title: 'Editor only'  },
          { mode: 'preview', label: '👁',   title: 'Preview only' },
        ].map(({ mode, label, title }) => (
          <button
            key={mode}
            title={title}
            onClick={() => onViewMode(mode)}
            className={`px-2 py-1 rounded-md text-xs transition-colors ${
              viewMode === mode
                ? 'bg-editor-surface text-editor-accent'
                : 'text-editor-muted hover:text-editor-text'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Copy markdown */}
      <button
        onClick={handleCopy}
        title="Copy markdown"
        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs text-editor-muted hover:text-editor-text hover:bg-editor-border transition-colors mr-1"
      >
        {copyDone ? '✓ Copied' : 'Copy MD'}
      </button>

      {/* Export HTML */}
      <button
        onClick={onExport}
        title="Export as HTML"
        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs bg-editor-accent/20 text-editor-accent hover:bg-editor-accent/30 transition-colors"
      >
        Export HTML
      </button>

    </div>
  )
}
