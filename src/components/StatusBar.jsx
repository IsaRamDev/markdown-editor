import { getStats } from '../lib/markdown'

/**
 * Bottom status bar — word count, char count, estimated read time.
 * Intentionally kept minimal — status bars should never compete with content.
 */
export default function StatusBar({ content, viewMode }) {
  const { words, chars, readMin } = getStats(content)

  return (
    <div className="flex items-center justify-between px-4 h-7 bg-editor-bg border-t border-editor-border flex-shrink-0">
      <div className="flex items-center gap-4">
        <Stat label="words"    value={words.toLocaleString()} />
        <Stat label="chars"    value={chars.toLocaleString()} />
        <Stat label="read"     value={`~${readMin} min`}      />
      </div>
      <div className="flex items-center gap-3">
        <span className="text-[10px] text-editor-muted font-mono uppercase tracking-wider">
          Markdown
        </span>
        <span className="text-[10px] text-editor-muted font-mono">
          {viewMode === 'split' ? 'split' : viewMode === 'editor' ? 'editor' : 'preview'}
        </span>
      </div>
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <span className="text-[11px] text-editor-muted font-mono">
      <span className="text-editor-text">{value}</span>{' '}{label}
    </span>
  )
}
