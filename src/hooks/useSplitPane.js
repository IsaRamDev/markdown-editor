import { useState, useRef, useEffect, useCallback } from 'react'

/**
 * Manages a draggable split pane divider.
 * Returns the split percentage (0-100) and refs/handlers to wire up.
 *
 * Implementation notes:
 * - Uses document-level mousemove/mouseup so dragging outside the container
 *   doesn't break the interaction (standard behavior in all split-pane libs).
 * - Clamps between 20% and 80% to prevent either pane from becoming unusable.
 * - `isDragging` is exposed so the divider can apply a visual active state.
 */
export function useSplitPane(initialSplit = 50) {
  const [split, setSplit]         = useState(initialSplit)
  const [isDragging, setDragging] = useState(false)
  const containerRef              = useRef(null)
  const dragging                  = useRef(false)

  const onMouseMove = useCallback((e) => {
    if (!dragging.current || !containerRef.current) return
    e.preventDefault()
    const rect    = containerRef.current.getBoundingClientRect()
    const newSplit = ((e.clientX - rect.left) / rect.width) * 100
    setSplit(Math.min(Math.max(newSplit, 20), 80))
  }, [])

  const onMouseUp = useCallback(() => {
    dragging.current = false
    setDragging(false)
    document.body.style.cursor    = ''
    document.body.style.userSelect = ''
  }, [])

  useEffect(() => {
    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseup',   onMouseUp)
    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseup',   onMouseUp)
    }
  }, [onMouseMove, onMouseUp])

  const onDividerMouseDown = useCallback((e) => {
    e.preventDefault()
    dragging.current               = true
    setDragging(true)
    document.body.style.cursor     = 'col-resize'
    document.body.style.userSelect = 'none'
  }, [])

  return { split, isDragging, containerRef, onDividerMouseDown }
}
