# ✍️ Inkwell — Markdown Editor

A distraction-free markdown editor with live split-pane preview, syntax-highlighted code blocks, multiple documents, and full localStorage persistence.

**[Live Demo →](https://your-vercel-url.vercel.app)** · **[Portfolio →](https://isaramdev.com)**

---

## Features

- **Resizable split pane** — drag the divider; clamps between 20%/80%
- **Syntax highlighting** — 100+ languages via `react-syntax-highlighter` + `vscDarkPlus`
- **Three view modes** — Split / Editor only / Preview only
- **Formatting toolbar** — H1–H3, bold, italic, strikethrough, code, links, images, tables, task lists
- **Keyboard shortcuts** — `Ctrl+B` bold, `Ctrl+I` italic, `Ctrl+K` link, `Ctrl+\`` code
- **Insert at cursor** — wraps selected text or inserts placeholder; cursor lands inside the syntax
- **Line numbers** — updates live with content
- **Multiple documents** — create, rename, delete; all in the sidebar
- **Auto-saved** to `localStorage` — nothing lost on refresh
- **Export as HTML** — downloads a self-contained HTML file
- **Copy Markdown** — one-click clipboard copy
- **Status bar** — word count, character count, estimated read time

---

## Getting Started

```bash
npm install
npm run dev   # http://localhost:5173
```

---

## Tech Stack

| | Choice | Why |
|---|---|---|
| Build | Vite | Fast HMR, optimized output |
| UI | React 18 | Hooks, custom hook composition |
| Preview | `react-markdown` + `remark-gfm` | GFM tables, task lists, strikethrough |
| Highlighting | `react-syntax-highlighter` (Prism) | 100+ languages, VS Code Dark+ theme |
| Styling | Tailwind CSS | Utility-first, zero runtime |
| Persistence | `localStorage` via custom hook | No backend needed |

---

## Architecture Decisions

### `useEditor` — single hook owns all state
All document state, formatting insertions, and keyboard shortcuts live in one hook. UI components are pure — they receive data and callbacks, nothing else. This is the same pattern used in production editors like Notion's block editor.

### Insert-at-cursor with `selectionStart`/`selectionEnd`
The toolbar inserts markdown by reading the textarea's `selectionStart` and `selectionEnd`. If text is selected, it wraps it. If not, it inserts a placeholder and selects it so the user can immediately type over it. `requestAnimationFrame` defers focus restoration until after React's render cycle completes.

### `useSplitPane` — document-level listeners
Mouse events for the divider are registered on `document`, not on the container. This is the correct pattern: if the user drags quickly, the mouse can leave the container before `mouseup` fires — without document-level listeners, the drag would "stick". Both `mousemove` and `mouseup` are cleaned up on unmount.

### `useLocalStorage` — generic persistence hook
A single reusable hook that reads on mount (synchronously, to avoid flicker) and writes on every state change. Used for documents, active document ID, view mode, and sidebar state — four independent persisted keys, all managed with the same hook.

### Syntax highlighting via `react-markdown` components prop
`react-markdown` accepts a `components` map to replace any HTML element. We replace `<code>` with a custom renderer that checks for the `language-*` class added by remark — if found, it renders a `SyntaxHighlighter`; if not, it falls back to a plain `<code>` tag.

---

## Project Structure

```
src/
├── components/
│   ├── DocSidebar.jsx   # Document list — create, rename, delete
│   ├── Editor.jsx       # Textarea + line numbers
│   ├── Preview.jsx      # react-markdown + syntax highlighter
│   ├── StatusBar.jsx    # Word count, chars, read time
│   └── Toolbar.jsx      # Formatting buttons + view mode + export
├── hooks/
│   ├── useEditor.js     # All editor state, insert logic, keyboard shortcuts
│   ├── useLocalStorage.js # Generic localStorage persistence
│   └── useSplitPane.js  # Drag-to-resize split pane
├── lib/
│   └── markdown.js      # Stats, title extraction, HTML export, initial content
├── App.jsx              # Layout, view mode, pane wiring
└── index.css            # Tailwind + editor + preview typography
```

---

## License

MIT
