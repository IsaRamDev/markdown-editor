import { useState, useCallback } from 'react'
import { useEditor }     from './hooks/useEditor'
import { useSplitPane }  from './hooks/useSplitPane'
import { useLocalStorage } from './hooks/useLocalStorage'
import { markdownToHtml }  from './lib/markdown'

import DocSidebar from './components/DocSidebar'
import Toolbar    from './components/Toolbar'
import Editor     from './components/Editor'
import Preview    from './components/Preview'
import StatusBar  from './components/StatusBar'

export default function App() {
  const {
    docs, activeDoc, activeId, setActiveId,
    updateContent, newDoc, deleteDoc, renameDoc,
    insert, insertLine, handleKeyDown, textareaRef,
  } = useEditor()

  const [viewMode, setViewMode]   = useLocalStorage('inkwell-view', 'split')
  const [sidebarOpen, setSidebar] = useLocalStorage('inkwell-sidebar', true)
  const { split, isDragging, containerRef, onDividerMouseDown } = useSplitPane(50)

  /** Dispatches toolbar actions to the appropriate hook method. */
  const handleToolbarAction = useCallback((type, ...args) => {
    if (type === 'wrap')   insert(args[0], args[1], args[2])
    if (type === 'line')   insertLine(args[0])
    if (type === 'insert') {
      const ta    = textareaRef.current
      const start = ta?.selectionStart ?? activeDoc.content.length
      const val   = activeDoc.content
      updateContent(val.slice(0, start) + args[0] + val.slice(start))
    }
  }, [insert, insertLine, updateContent, activeDoc, textareaRef])

  /** Export the current document as a downloadable HTML file. */
  const handleExport = useCallback(() => {
    const html = markdownToHtml(activeDoc.content)
    const blob = new Blob([html], { type: 'text/html' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href     = url
    a.download = `${activeDoc.title.replace(/\s+/g, '-').toLowerCase()}.html`
    a.click()
    URL.revokeObjectURL(url)
  }, [activeDoc])

  /** Copy raw markdown to clipboard. */
  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(activeDoc.content)
  }, [activeDoc])

  const showEditor  = viewMode === 'editor'  || viewMode === 'split'
  const showPreview = viewMode === 'preview' || viewMode === 'split'

  return (
    <div className="flex h-full bg-editor-bg overflow-hidden">

      {/* Sidebar toggle (mobile / collapsed) */}
      {!sidebarOpen && (
        <button
          onClick={() => setSidebar(true)}
          className="absolute left-2 top-3 z-10 w-7 h-7 rounded bg-editor-surface border border-editor-border text-editor-muted hover:text-editor-text flex items-center justify-center text-xs"
          title="Open sidebar"
        >
          ☰
        </button>
      )}

      {/* Document sidebar */}
      {sidebarOpen && (
        <div className="relative flex-shrink-0">
          <DocSidebar
            docs={docs}
            activeId={activeId}
            onSelect={setActiveId}
            onNew={newDoc}
            onDelete={deleteDoc}
            onRename={renameDoc}
          />
          <button
            onClick={() => setSidebar(false)}
            className="absolute top-3 -right-2.5 z-10 w-5 h-5 rounded-full bg-editor-border border border-editor-surface text-editor-muted hover:text-editor-text flex items-center justify-center text-[10px]"
            title="Collapse sidebar"
          >
            ‹
          </button>
        </div>
      )}

      {/* Main area */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Toolbar */}
        <Toolbar
          onAction={handleToolbarAction}
          viewMode={viewMode}
          onViewMode={setViewMode}
          onExport={handleExport}
          onCopy={handleCopy}
          saved
        />

        {/* Panes */}
        <div ref={containerRef} className="flex flex-1 min-h-0 overflow-hidden">

          {/* Editor */}
          {showEditor && (
            <div
              className="flex flex-col min-w-0 overflow-hidden"
              style={{ width: showPreview ? `${split}%` : '100%' }}
            >
              <Editor
                content={activeDoc?.content ?? ''}
                onChange={updateContent}
                onKeyDown={handleKeyDown}
                textareaRef={textareaRef}
              />
            </div>
          )}

          {/* Resizable divider */}
          {showEditor && showPreview && (
            <div
              className={`split-divider ${isDragging ? 'dragging' : ''}`}
              onMouseDown={onDividerMouseDown}
              title="Drag to resize"
            />
          )}

          {/* Preview */}
          {showPreview && (
            <div
              className="min-w-0 overflow-hidden"
              style={{ width: showEditor ? `${100 - split}%` : '100%' }}
            >
              <Preview content={activeDoc?.content ?? ''} />
            </div>
          )}

        </div>

        {/* Status bar */}
        <StatusBar content={activeDoc?.content ?? ''} viewMode={viewMode} />
      </div>
    </div>
  )
}
