# Google Apps Script: syncing Notes with Google Drive

The script stores note files in the `Notes Sync` folder on the script owner's
Google Drive. The PWA communicates with it through the `Bridge.html` iframe
bridge, so CORS is not required.

## Deployment

1. Open [script.google.com](https://script.google.com/) and create a new project.
2. Add the following files to the project:
   - `Code.gs` — server-side functions;
   - `Bridge.html` — bridge for `google.script.run`;
   - `appsscript.json` — manifest (enable "Project Settings → Show
     `appsscript.json` manifest file" if needed).
3. In "Project Settings → Script Properties", create a property:
   - `SYNC_TOKEN` — a long random string (for example, a UUID).
   You can also run `setupSync()` and copy the token from the execution log.
4. Deploy the Web App using one of the methods below.

### Automatic deployment

1. In the [Google Cloud Console](https://console.cloud.google.com/), open the
   project linked to Apps Script and enable the **Apps Script API**.
2. In the Apps Script editor, select the `setupSyncAndDeploy` function and run
   it. On the first run, grant access to Drive and the Apps Script API.
3. The execution log will show:

   ```text
   SYNC_TOKEN=...
   WEB_APP_URL=https://script.google.com/macros/s/.../exec
   CONNECT_URL=https://nionoku.github.io/notes/?drive_token=...&drive_url=...
   ```

   Open `CONNECT_URL` — the app will save the URL and token and remove them
   from the address bar.

   The default base URL is `https://nionoku.github.io/notes/`. If the app is
   hosted elsewhere, pass the base URL as the second argument:

   ```js
   setupSyncAndDeploy(false, 'https://example.com/notes/');
   ```

The function creates a new version and a new Web App deployment. The current
token is reused; to issue a new one, call `setupSyncAndDeploy(true)`.

### Manual deployment

Use **Deploy → New deployment → Web App**:

- Execute as: **Me**
- Who has access: **Anyone**

Copy the URL that looks like
`https://script.google.com/macros/s/.../exec`.

## Connecting from the app

In the app, open the "⋯" menu → "Enter access token" and provide the URL and
token.

You can also pass the parameters in a link:

```text
https://your-notes.example/?drive_token=TOKEN&drive_url=https://script.google.com/macros/s/.../exec
```

After the page opens, the token is saved in the browser and removed from the
address bar.

## Deletion

Deleting an archived note does not erase its data on Google Drive. The note
directory `<id>/` is renamed to `~<id>/` and no longer appears in the sync
manifest together with all its attachments. This requires a new Web App version
with the `delete` method.

## What goes into the manifest

Only note directories with a 32-character hex ID and their contents are
included in the manifest. Files and folders starting with `.` or `~` are
ignored.

## Limitations

- Files larger than 8 MB are not synced.
- Deletions do not propagate: a file missing locally will be downloaded again,
  and a file deleted on the server will be uploaded again.
- If a file is modified on two devices at the same time, the more recently
  modified version wins, and the sync status shows the number of conflicts.
- Apps Script has daily quotas and a maximum execution time of about 6 minutes.
  This is enough for a typical notes database; store large videos and archives
  separately.
- The token is effectively a password for your Web App. Do not publish a link
  containing `drive_token`, use a long random value, and rotate it through the
  `SYNC_TOKEN` property when necessary.

## If the app reports "Could not connect to Apps Script"

This is an iframe bridge timeout: the `Bridge.html` page did not load or did not
send the `ready` message.

1. Open the Web App URL in a new tab with `?action=bridge` appended:

   ```text
   https://script.google.com/macros/s/.../exec?action=bridge
   ```

   The **Notes Sync Bridge** page should open and show **Connected**. If you see
   a Google sign-in page, a 404, or a script error, the problem is in the
   deployment rather than in the app.

2. In Apps Script, open **Deploy → Manage deployments**, click the pencil icon,
   and choose **New version**. Saving the project alone is not enough — the Web
   App runs a published version.

3. Check the deployment settings:
   - **Execute as**: `Me`;
   - **Who has access**: `Anyone` (not "Anyone with a Google account").

4. Make sure the project contains the `Bridge.html` file and that `Code.gs` has
   a `doGet` function with `XFrameOptionsMode.ALLOWALL`.

5. Copy the URL specifically from the **Web App** and verify that it ends with
   `/exec`, not `/dev`.

6. If the bridge page opens but the app still cannot connect, check third-party
   iframe/cookie blocking, privacy extensions, or try a different browser.
