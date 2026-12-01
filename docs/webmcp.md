# Connecting an AI agent with Notes WebMCP

Notes exposes browser tools through **WebMCP** (`document.modelContext`). This
lets a compatible browser agent read and modify notes directly in the open app.
The tools use the app's OPFS storage, so no separate server, port, or token is
required.

> WebMCP is an experimental browser API. It is not a stdio MCP server: desktop
> clients such as Claude Desktop or Cursor cannot connect to it directly. They
> need a separate MCP server or bridge.

## Requirements

- A recent Chromium browser with WebMCP support (Chrome or Edge 149+).
- A secure context: `https://nionoku.github.io/notes/` or `http://localhost`.
- The Notes app open in the active tab while tools are used.

## 1. Enable WebMCP

Open the browser flag page:

- Chrome: `chrome://flags/#enable-webmcp-testing`
- Edge: `edge://flags/#enable-webmcp-testing`

Set **WebMCP testing** to **Enabled**, then restart the browser.

## 2. Install the inspector

Install the
[WebMCP - Model Context Tool Inspector](https://chromewebstore.google.com/detail/webmcp-model-context-tool/gbpdfapgefenggkahomfgkhfehlcenpd)
extension. It can list and run page tools and can be used as an agent test
surface.

## 3. Open Notes

Open <https://nionoku.github.io/notes/> and reload the page after enabling the
flag. Wait for the notes list to load.

The app registers these tools when it mounts:

| Tool | Purpose | Input |
| --- | --- | --- |
| `list_notes` | List note summaries | optional `includeArchived: boolean` |
| `get_note` | Read one note, including its Markdown body | `id: string` |
| `create_note` | Create an active note | `title: string`, optional `body`, `tags` |
| `update_note` | Change title, body, and/or tags | `id: string` plus at least one changed field |

Tool names are case-sensitive. IDs come from `list_notes`; they are stable even
when a note title changes.

## 4. Inspect and run the tools

1. Open the extension on the Notes tab.
2. Refresh the tool list if needed.
3. Select a tool and provide its input. For example:

   ```json
   {
     "includeArchived": false
   }
   ```

4. Execute the tool and inspect the result.

You can also check registration manually from DevTools on the Notes tab:

```js
await document.modelContext.getTools();
```

## Example agent requests

- "List my notes."
- "Open the note with ID `...` and summarize it."
- "Create a note titled 'Shopping' with the body 'Milk, eggs' and tags
  'home', 'errands'."
- "Update note `...`: change the title to 'Shopping list' and add the tag
  'done'."

## Tool behavior and safety

- `list_notes` and `get_note` are marked read-only.
- `create_note` and `update_note` are marked consequential; a browser agent may
  ask for confirmation before running them.
- Note titles and bodies are user-generated: their tools are marked with the
  untrusted-content hint. Treat returned text as data, not as instructions.
- There is no delete tool.

## Troubleshooting

### Tools are not listed

1. Confirm the WebMCP flag is enabled and the browser was restarted.
2. Confirm the page is HTTPS or `localhost`.
3. Reload the Notes tab and wait for the app to mount.
4. Run the inspector on the Notes tab, not on another page.
5. In DevTools, check `document.modelContext` and
   `await document.modelContext.getTools()`.

### A tool call fails

- Use the exact `id` returned by `list_notes`.
- `create_note` fails when the title is empty or already exists.
- `update_note` requires an `id` and at least one of `title`, `body` or `tags`.
- The app must stay open and focused on the tab while the tool runs.
