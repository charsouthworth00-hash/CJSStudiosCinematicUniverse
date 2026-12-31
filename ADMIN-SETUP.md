# Cosmic Future Movies admin setup

The movie list now lives in `movies.json`, and the website reads it automatically. The admin page is `/admin.html`.

## One-time GitHub sign-in setup

1. While signed into the GitHub account `charsouthworth00-hash`, open **GitHub → Settings → Developer settings → OAuth Apps**.
2. Choose **New OAuth App**.
3. Set an application name such as **Cosmic Future Movies Admin**.
4. Set the homepage URL to your published website URL.
5. Set the Authorization callback URL to your published website URL (the device flow does not use a callback, but GitHub requires this field).
6. Create the app, then open its settings and enable **Device Flow**.
7. Copy its **Client ID**.
8. Open `admin.html` in this repository and replace `PASTE_YOUR_GITHUB_OAUTH_APP_CLIENT_ID_HERE` with that Client ID. Commit the change.

## Use the admin panel

1. Open your website's `/admin.html` page.
2. Click **Connect GitHub**.
3. Open the GitHub device verification page and enter the one-time code.
4. Add, edit, or delete films, then choose **Save & Publish**.

## Permission note

This first version uses GitHub OAuth's `public_repo` permission so it can update the public movie database. GitHub OAuth permissions are not limited to this one repository: authorising it grants the app write access to your public repositories. Only enable this for an OAuth app you control, and revoke its access in GitHub Settings → Applications if you stop using it.

The OAuth Client ID is public and is not a password. Never put a client secret, personal access token, or other secret in this website's code.

GitHub Pages may take a short time to publish each saved update.
