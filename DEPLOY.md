# DEPLOY.md — Publish to GitHub Pages (+ custom domain)

Plain static site (HTML/CSS/JS). No build step. Push to GitHub, turn on Pages. ~5 min.

---

## A. One-time setup (per client site)

You need the `gh` CLI logged in (`gh auth login`) once on your machine.

From inside the site folder (the one containing `index.html`):

```bash
git init
git add -A
git commit -m "Launch <business name> website"

gh repo create <business-slug>-site --public --source=. --push

gh api -X POST repos/<your-username>/<business-slug>-site/pages \
  -f "source[branch]=master" -f "source[path]=/"
```

Live at:
```
https://<your-username>.github.io/<business-slug>-site/
```
(1–2 minutes the first time.)

> Prefer the website? Create a repo, upload all files, then **Settings → Pages →
> Source: Deploy from a branch → `master` / `/root` → Save.**

---

## B. Updating later

```bash
git add -A
git commit -m "Update content"
git push
```
Live in ~1 minute (hard-refresh Ctrl+F5 to bust cache).

---

## C. Custom domain (e.g. `www.thegroomer.com`)

1. **Add a `CNAME` file** (no extension) in the site root, containing just:
   ```
   www.thegroomer.com
   ```
   Commit & push. (Or set it in **Settings → Pages → Custom domain**.)

2. **Point DNS** at the registrar:
   - `www` subdomain → **CNAME** record: Host `www` → Value `<your-username>.github.io`
   - Apex/root domain → four **A** records for `@`:
     ```
     185.199.108.153
     185.199.109.153
     185.199.110.153
     185.199.111.153
     ```

3. **Enable HTTPS** in Settings → Pages once DNS resolves (tick *Enforce HTTPS*).

---

## D. Troubleshooting

| Symptom                         | Fix                                                  |
|---------------------------------|------------------------------------------------------|
| 404 right after enabling Pages  | Wait 1–2 min and refresh.                            |
| CSS/JS not loading              | Paths are **relative** (`css/…`, `js/…`) — keep the folder structure; don't move files. |
| Old content showing             | Hard refresh (Ctrl+F5).                             |
| Custom domain "not configured"  | DNS hasn't propagated — wait, re-check Settings → Pages. |
| Map / photos blank              | Check `data.js` paths and that images were committed (`git status`). |

---

### File tree (don't rename/move these)
```
index.html  services.html  gallery.html  about.html  contact.html
css/styles.css
js/data.js   ← the ONLY file you edit per client
js/main.js
img/…        ← hero, about, gallery-*, ba-*-before/after
FILL.md  DEPLOY.md
```
