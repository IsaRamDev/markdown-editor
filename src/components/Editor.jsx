/**
 * Editor pane — the raw markdown textarea.
 * Keyboard shortcuts are handled by the useEditor hook via onKeyDown.
 */
export default function Editor({ content, onChange, onKeyDown, textareaRef }) {
  return (
    <div className="flex h-full bg-editor-bg overflow-hidden">
      {/* Line numbers */}
      <LineNumbers content={content} />

      {/* Textarea */}
      <textarea
        ref={textareaRef}
        value={content}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        spellCheck
        autoComplete="off"
        autoCorrect="on"
        className="editor-textarea flex-1"
        placeholder="Start writing…"
        aria-label="Markdown editor"
      />
    </div>
  )
}

function LineNumbers({ content }) {
  const lines = content.split('\n').length
  return (
    <div
      className="select-none text-right py-6 pr-3 pl-3 text-editor-muted font-mono text-xs leading-[1.75] flex-shrink-0 min-w-[3rem] overflow-hidden"
      aria-hidden="true"
    >
      {Array.from({ length: lines }, (_, i) => (
        <div key={i}>{i + 1}</div>
      ))}
    </div>
  )
}
