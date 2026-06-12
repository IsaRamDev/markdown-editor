import { useState } from 'react'
import { getStats, extractTitle } from '../lib/markdown'

export default function DocSidebar({ docs, activeId, onSelect, onNew, onDelete, onRename }) {
  return (
    <aside className="w-52 flex-shrink-0 bg-editor-bg border-r border-editor-border flex flex-col h-full">

      {/* Header */}
      <div className="flex items-center justify-between px-3 py-3 border-b border-editor-border">
        <div className="flex items-center gap-2">
          <span className="text-editor-accent text-sm">✍️</span>
          <span className="text-xs font-semibold text-editor-text">Inkwell</span>
        </div>
        <button
          onClick={onNew}
          title="New document"
          className="w-6 h-6 rounded flex items-center justify-center text-editor-muted hover:text-editor-text hover:bg-editor-border transition-colors text-sm"
        >
          +
        </button>
      </div>

      {/* Doc list */}
      <nav className="flex-1 overflow-y-auto py-1">
        {docs.map((doc) => (
          <DocItem
            key={doc.id}
            doc={doc}
            active={doc.id === activeId}
            onSelect={() => onSelect(doc.id)}
            onDelete={() => onDelete(doc.id)}
            onRename={(title) => onRename(doc.id, title)}
          />
        ))}
      </nav>

      {/* Footer */}
      <div className="px-3 py-2 border-t border-editor-border">
        <p className="text-[10px] text-editor-muted">
          {docs.length} doc{docs.length !== 1 ? 's' : ''} · auto-saved
        </p>
      </div>
    </aside>
  )
}

function DocItem({ doc, active, onSelect, onDelete, onRename }) {
  const [editing, setEditing]   = useState(false)
  const [title, setTitle]       = useState(doc.title)
  const [hovered, setHovered]   = useState(false)
  const { words }               = getStats(doc.content)
  const displayTitle            = extractTitle(doc.content) !== 'Untitled' ? extractTitle(doc.content) : doc.title

  const commitRename = () => {
    setEditing(false)
    if (title.trim()) onRename(title.trim())
  }

  return (
    <div
      className={`group relative flex flex-col px-3 py-2.5 cursor-pointer border-b border-editor-border/40 transition-colors ${
        active ? 'bg-editor-surface border-l-2 border-l-editor-accent' : 'hover:bg-editor-surface/50'
      }`}
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {editing ? (
        <input
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={commitRename}
          onKeyDown={(e) => { if (e.key === 'Enter') commitRename(); if (e.key === 'Escape') setEditing(false) }}
          onClick={(e) => e.stopPropagation()}
          className="bg-editor-border text-editor-text text-xs rounded px-1 py-0.5 outline-none w-full"
        />
      ) : (
        <p className={`text-xs font-medium truncate ${active ? 'text-editor-text' : 'text-editor-muted'}`}>
          {displayTitle}
        </p>
      )}
      <p className="text-[10px] text-editor-muted mt-0.5 font-mono">{words} words</p>

      {/* Actions */}
      {hovered && !editing && (
        <div className="absolute right-2 top-2 flex gap-1" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => setEditing(true)}
            className="w-5 h-5 rounded text-[10px] text-editor-muted hover:text-editor-text hover:bg-editor-border flex items-center justify-center"
            title="Rename"
          >
            ✏
          </button>
          <button
            onClick={() => onDelete(doc.id)}
            className="w-5 h-5 rounded text-[10px] text-editor-muted hover:text-red-400 hover:bg-editor-border flex items-center justify-center"
            title="Delete"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  )
}
