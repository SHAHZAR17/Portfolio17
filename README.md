# Malik Shahzar Mahmood — Portfolio

Video editing × full-stack web development portfolio. Static site (HTML/CSS/JS),
no build step. Videos stream from Google Drive, so the repo stays light and fast.

## Deploy on GitHub Pages (one time, ~2 minutes)

1. Create a new **public** repository on GitHub, e.g. `shahzar-portfolio`.
2. Push this folder to it:
   ```bash
   git init && git add . && git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/shahzar-portfolio.git
   git push -u origin main
   ```
3. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
   The included workflow (`.github/workflows/pages.yml`) deploys automatically.
4. Your site goes live at `https://<your-username>.github.io/shahzar-portfolio/`
   (for a root URL with no repo name, name the repo `<your-username>.github.io`).

Every later push to `main` redeploys automatically.

## Edit everything — Site Settings

Open **`/admin.html`** on the live site (also linked in the footer as "Site settings").
Every piece of content is editable there: name, photo, colours, stats, videos,
services, projects, process, social links.

- **Save & Preview** — instant preview on your device.
- **Publish to GitHub** — commits the changes so clients see them (needs a
  fine-grained personal access token with *Contents: Read and write* on this
  repo only; it stays in your browser, never in the code).
- **Export / Import** — download or restore the `config.js` settings file.

Under the hood, all content lives in one file: `js/config.js`.

## Add a new video

1. Upload to your Google Drive folder, sharing = "Anyone with the link".
2. Copy the link; the code between `/file/d/` and `/view` is the file ID.
3. In Site Settings → Videos → Add, paste the ID, title and description. Publish.

## Files

| File | Purpose |
|---|---|
| `index.html` | The portfolio page |
| `admin.html` | Site Settings (edit everything) |
| `js/config.js` | All content — the single source of truth |
| `js/app.js` | Renders the page from config |
| `js/admin.js` | Settings editor + GitHub publishing |
| `css/style.css` | Design system |
| `assets/img/shahzar.svg` | Portrait photo |
