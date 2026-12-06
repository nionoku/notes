# 📝 Notes

**Version:** `1.13.1`

Notes is a local-first Markdown knowledge base that runs entirely in the
browser. Documents live in the Origin Private File System (OPFS), the app works
offline as a PWA, and an optional Google Drive integration keeps devices in
sync.

## ✨ What It Does

- 📝 Create and manage Markdown notes with tags.
- 🔎 Search notes by title, headings (`#`), and tags.
- 📦 Export the whole vault to ZIP.
- ☁️ Sync notes with Google Drive through Apps Script.
- 📲 Work offline as an installable PWA.

## 🚀 App and Google Drive Sync

The app is deployed at:

**<https://nionoku.github.io/notes/>**

### Google Drive sync

1. Create a Google Apps Script Web App using the files in
   [`.sync-services/drive/`](.sync-services/drive/). Detailed deployment steps
   are in [`.sync-services/drive/README.md`](.sync-services/drive/README.md).
2. Deploy it with **Execute as: Me** and **Who has access: Anyone**, then copy
   the Web App URL ending in `/exec`.
3. Apply the connection settings using one of these methods:
   - **From the deployment log:** after running `setupSyncAndDeploy`, open the
     `CONNECT_URL` from the Apps Script execution log. The app will save the
     Web App URL and `SYNC_TOKEN` and remove them from the address bar.
   - **Manually:** in the app open the **⋯** menu → **Enter access token**, and
     paste the Web App URL and the `SYNC_TOKEN` from the Apps Script project.
4. Run sync from the same menu. Notes are stored in the `Notes Sync` folder on
   Google Drive.

## 🤖 WebMCP for AI Agents

In browsers with WebMCP support, the app registers tools that let a browser AI
agent work with the local notes:

- `list_notes` — list note summaries; use `includeArchived: true` to include
  archived notes;
- `get_note` — get a note by its stable ID, including the Markdown body;
- `create_note` — create a note with a title, optional body and tags;
- `update_note` — update the title, body and/or tags of an existing note.

No local server is required: the tools run in the page and use the same OPFS
storage as the app. Note content is marked as untrusted data for agents, and
create/update tools are marked as consequential. WebMCP is experimental and
only available in supported Chromium versions and secure contexts.

### Connecting an agent

See [docs/webmcp.md](docs/webmcp.md) for browser requirements, enabling
WebMCP, installing the inspector, the tool reference, examples and
troubleshooting.

WebMCP is browser-only: classic MCP clients such as Claude Desktop or Cursor
need a separate MCP server or bridge.

## 💻 Run Locally

### Requirements

- Node.js 22 LTS (Vite 8 requires Node.js 20.19+ or 22.12+)
- npm

### Development

```bash
git clone https://github.com/<username>/notes.git
cd notes
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

OPFS requires a secure context. `localhost` works; for a custom host use HTTPS.

### Local Production Build

```bash
npm run build
npm run preview
```

`preview` serves the production build locally, including the service worker and
PWA manifest. For a custom subpath:

```bash
BASE_PATH=/notes/ npm run build
BASE_PATH=/notes/ npm run preview
```

When hosting `dist/` on another static server, configure an SPA fallback to
`index.html` (or copy `index.html` to `404.html`) so direct document URLs work.
