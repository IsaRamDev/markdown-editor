import { useRef, useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { generateId, INITIAL_CONTENT } from '../lib/markdown'

/**
 * Central hook for the markdown editor.
 *
 * Manages:
 *  - Multiple documents (create, rename, delete, switch)
 *  - Persisted to localStorage via useLocalStorage
 *  - Toolbar insertions at cursor (wrapping selected text or inserting placeholder)
 *  - Keyboard shortcuts (Cmd/Ctrl + B/I/K/`)
 */
export function useEditor() {
  const textareaRef = useRef(null)

  const [docs, setDocs] = useLocalStorage('inkwell-docs', [
    { id: generateId(), title: 'Getting Started', content: INITIAL_CONTENT, createdAt: Date.now() },
  ])
  const [activeId, setActiveId] = useLocalStorage('inkwell-active', docs[0]?.id ?? null)

  const activeDoc = docs.find((d) => d.id === activeId) ?? docs[0]

  const updateContent = useCallback((content) => {
    setDocs((prev) => prev.map((d) => d.id === activeId ? { ...d, content } : d))
  }, [activeId, setDocs])

  const newDoc = useCallback(() => {
    const doc = { id: generateId(), title: 'Untitled', content: '# Untitled\n\n', createdAt: Date.now() }
    setDocs((prev) => [doc, ...prev])
    setActiveId(doc.id)
  }, [setDocs, setActiveId])

  const deleteDoc = useCallback((id) => {
    setDocs((prev) => {
      const next = prev.filter((d) => d.id !== id)
      if (next.length === 0) {
        const fresh = { id: generateId(), title: 'Untitled', content: '# Untitled\n\n', createdAt: Date.now() }
        setActiveId(fresh.id)
        return [fresh]
      }
      if (id === activeId) setActiveId(next[0].id)
      return next
    })
  }, [activeId, setDocs, setActiveId])

  const renameDoc = useCallback((id, title) => {
    setDocs((prev) => prev.map((d) => d.id === id ? { ...d, title } : d))
  }, [setDocs])

  /**
   * Inserts markdown syntax at the current cursor position.
   * If text is selected, wraps it with before/after.
   * If nothing is selected, inserts a placeholder between before/after.
   *
   * @param {string} before - syntax to insert before the selection
   * @param {string} after  - syntax to insert after the selection
   * @param {string} placeholder - default text when nothing is selected
   */
  const insert = useCallback((before, after = '', placeholder = '') => {
    const ta = textareaRef.current
    if (!ta) return

    const start    = ta.selectionStart
    const end      = ta.selectionEnd
    const selected = ta.value.slice(start, end)
    const text     = selected || placeholder
    const newVal   = ta.value.slice(0, start) + before + text + after + ta.value.slice(end)

    updateContent(newVal)

    // Restore focus and set cursor inside the inserted syntax
    requestAnimationFrame(() => {
      ta.focus()
      const cursor = selected
        ? start + before.length + text.length + after.length
        : start + before.length + text.length
      ta.setSelectionRange(
        selected ? start + before.length : start + before.length,
        cursor
      )
    })
  }, [updateContent])

  /**
   * Inserts a block-level prefix (heading, list item, quote) at line start.
   * Toggles off if the line already starts with the prefix.
   */
  const insertLine = useCallback((prefix) => {
    const ta = textareaRef.current
    if (!ta) return

    const start      = ta.selectionStart
    const lineStart  = ta.value.lastIndexOf('\n', start - 1) + 1
    const lineText   = ta.value.slice(lineStart)
    const alreadyOn  = lineText.startsWith(prefix)
    const newVal     = alreadyOn
      ? ta.value.slice(0, lineStart) + lineText.slice(prefix.length)
      : ta.value.slice(0, lineStart) + prefix + lineText

    updateContent(newVal)
    requestAnimationFrame(() => {
      ta.focus()
      const offset = alreadyOn ? -prefix.length : prefix.length
      ta.setSelectionRange(start + offset, start + offset)
    })
  }, [updateContent])

  /** Keyboard shortcut handler — attach to the textarea onKeyDown. */
  const handleKeyDown = useCallback((e) => {
    const mod = e.metaKey || e.ctrlKey
    if (!mod) return

    switch (e.key) {
      case 'b': e.preventDefault(); insert('**', '**', 'bold text');         break
      case 'i': e.preventDefault(); insert('_', '_', 'italic text');          break
      case 'k': e.preventDefault(); insert('[', '](url)', 'link text');       break
      case '`': e.preventDefault(); insert('`', '`', 'code');                 break
      case 's': e.preventDefault(); /* already auto-saved */                  break
      default: break
    }
  }, [insert])

  return {
    docs,
    activeDoc,
    activeId,
    setActiveId,
    updateContent,
    newDoc,
    deleteDoc,
    renameDoc,
    insert,
    insertLine,
    handleKeyDown,
    textareaRef,
  }
}
