---
title: Tinta
file: tinta.exe
summary: A light, offline Markdown editor for Windows that shows live what other programs changed in the open file.
icon: tinta
featured: true
order: 1
stack: [Rust, Tauri, JavaScript, CodeMirror]
cover: { webm: 'projects/tinta/demo.webm', mp4: 'projects/tinta/demo.mp4', poster: 'projects/tinta/poster.jpg', width: 1920, height: 1032, alt: 'Recording of Tinta: tabs, live preview and a passage changed by another program lighting up in green.' }
# Download: once the installer is published, delete the "links: []" line and remove the # from the two lines below.
# links:
#   - { label: 'Download for Windows', href: '<installer link>' }
links: []
---

## The problem

More and more, my text files get written by other programs while I read them: a script that updates a checklist, a tool that generates a report, an assistant that rewrites a plan. In the editors I used, the open file either went stale without a word, or reloaded in full and took the cursor, the scroll position and whatever I had just typed with it.

Tinta is a light, offline Markdown editor for Windows built around that situation: the file can change at any moment, and the editor shows what changed without getting in the reader's way.

## What it does

- Pins folders to the sidebar showing only `.md` files, and opens each file in a tab.
- Shows the text formatted and brings the syntax back only on the cursor's line.
- When another program writes the file, swaps only the passages that changed and lights them up in green for a few seconds.
- Merges edits made at the same time without losing text. If both touched the same passage, a banner asks which version stays.
- Lets you comment on passages, with Done and Dismiss.
- Saves on its own and remembers folders, tabs, cursor, scroll position and window between sessions.

## Technical decisions

**Rust, with Tauri, for everything that touches the disk.** The backend lists folders, reads and writes files and watches the disk for changes with the `notify` crate. A single-instance plugin makes a file opened from Windows arrive as a tab in the window that is already open. The interface is HTML, CSS and JavaScript, drawn by the WebView that ships with Windows, so the app does not carry a browser of its own.

**CodeMirror 6 as the editor.** Live preview is an extension that walks the Markdown syntax tree and hides the marks outside the lines with a cursor, swapping list markers, checkboxes and horizontal rules for widgets. Each tab keeps its own editor state, so undo is separate per tab too.

**Merging by passage, from the last saved version.** Tinta keeps the text it last saved. When the file changes on disk, it works out, from that version, what you changed and what the other program changed, using `presentableDiff` from `@codemirror/merge`. If the passages don't touch, the outside changes are applied over yours as a transaction kept out of undo, and the result is saved right after. If they cross, touch or insert at the same point, nothing is saved until you choose. Choosing the version on disk goes into the history, so Ctrl+Z brings your text back. Before every save Tinta also reads the file again, so it never wipes out a change that arrived in between.

**Atomic saves.** The text goes first to a temporary file in the same folder, is flushed to disk and only then takes the original's name. If the power goes in the middle, the old file is left whole, never half written. The file's line endings, CRLF or LF, stay as they were.

**Comments inside the file itself.** A comment is a pair of HTML comments around the passage, such as `<!-- comentário #1: check this date -->` and `<!-- /comentário #1 -->`. Other programs don't show these marks, so the file stays plain Markdown and the comment travels wherever the file goes. In Tinta the marks disappear, the passage is highlighted and the comment shows as a card in the margin. Marking it done adds a ✓, and dismissing it removes the marks and keeps the text.

## What comes next

- Collections, to group files from different folders freely, with drag and drop.
- Following a file when it is renamed or moved in Windows.
- Showing images and tables formatted.
- Reordering tabs by dragging.
- File search with Ctrl+P.
- Publishing the Windows installer here on this page.
