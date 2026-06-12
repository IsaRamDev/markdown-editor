export const generateId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID().slice(0, 8)
    : Math.random().toString(36).slice(2, 10)

/** Returns word count, character count, and estimated read time. */
export function getStats(text) {
  const words  = text.trim() ? text.trim().split(/\s+/).length : 0
  const chars  = text.length
  const readMin = Math.max(1, Math.ceil(words / 200))
  return { words, chars, readMin }
}

/** Extracts the first H1 title from markdown, falls back to 'Untitled'. */
export function extractTitle(content) {
  const match = content.match(/^#\s+(.+)$/m)
  return match ? match[1].trim() : 'Untitled'
}

/** Converts markdown to a plain-HTML string for export (uses the DOM). */
export function markdownToHtml(content) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Exported from Inkwell</title>
  <style>
    body { font-family: Georgia, serif; max-width: 720px; margin: 40px auto; padding: 0 24px; color: #374151; line-height: 1.8; }
    h1,h2,h3 { font-family: system-ui, sans-serif; }
    pre { background: #1e1e2e; color: #cdd6f4; padding: 16px; border-radius: 8px; overflow-x: auto; }
    code { background: #f3f4f6; padding: .15em .4em; border-radius: 4px; }
    pre code { background: transparent; padding: 0; }
    blockquote { border-left: 4px solid #89b4fa; background: #eff6ff; margin: 0; padding: .75em 1.25em; }
  </style>
</head>
<body>
<pre>${content.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>
<p style="color:#9ca3af;font-size:.8em;margin-top:2em">Exported from <strong>Inkwell</strong></p>
</body>
</html>`
}

export const INITIAL_CONTENT = `# Welcome to Inkwell ✍️

> A distraction-free markdown editor with live preview, syntax highlighting, and multiple documents — built with React + Vite.

## Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| **Bold** | \`Cmd/Ctrl + B\` |
| *Italic* | \`Cmd/Ctrl + I\` |
| [Link](#) | \`Cmd/Ctrl + K\` |
| \`Inline code\` | \`Cmd/Ctrl + \`\` |

---

## Features

- 📝 **Split-pane editor** — drag the divider to resize
- 🎨 **Syntax highlighting** in code blocks
- 💾 **Auto-saved** to localStorage — nothing lost on refresh
- 📄 **Multiple documents** — manage in the sidebar
- 📊 **Word count & read time** in the status bar
- 📤 **Export as HTML** from the toolbar

## Code Blocks

\`\`\`javascript
// Custom hook — insert markdown at cursor
function useEditor() {
  const insert = (before, after, placeholder) => {
    const { selectionStart: start, selectionEnd: end } = textarea
    const selected = textarea.value.slice(start, end)
    const text = selected || placeholder
    setValue(
      textarea.value.slice(0, start) + before + text + after +
      textarea.value.slice(end)
    )
  }
  return { insert }
}
\`\`\`

\`\`\`css
.split-pane {
  display: flex;
  height: 100%;
}
.divider {
  width: 4px;
  cursor: col-resize;
  background: var(--border);
}
\`\`\`

## Task List

- [x] Live markdown preview
- [x] Syntax-highlighted code blocks
- [x] Resizable split pane
- [x] Persistent storage
- [ ] Dark mode for preview
- [ ] Export to PDF

## Blockquote

> "The best writing is rewriting."
> — E.B. White

---

*Start writing your own document, or create a new one from the sidebar.*
`
