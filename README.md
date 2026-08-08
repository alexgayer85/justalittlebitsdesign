# Just A Little Bits Design

Portfolio site for [justalittlebitsdesign.com](https://justalittlebitsdesign.com), hosted on **GitHub Pages**.

## Local preview

Open `index.html` in a browser, or from this folder:

```bash
python3 -m http.server 8080
```

Then visit <http://localhost:8080>.

## Deploy

Pushes to `main` publish automatically via GitHub Pages (Settings → Pages → Deploy from branch `main` / root).

## Custom domain (Porkbun)

1. In the repo: **Settings → Pages → Custom domain** → `justalittlebitsdesign.com` (and enable HTTPS when available).
2. At Porkbun DNS for `justalittlebitsdesign.com`:

| Type  | Host | Answer / value              | TTL  |
|-------|------|-----------------------------|------|
| A     | `@`  | `185.199.108.153`           | 600  |
| A     | `@`  | `185.199.109.153`           | 600  |
| A     | `@`  | `185.199.110.153`           | 600  |
| A     | `@`  | `185.199.111.153`           | 600  |
| CNAME | `www`| `alexgayer85.github.io`     | 600  |

Remove any parking A records that point elsewhere.

DNS can take a few minutes to a few hours. GitHub will then issue a free HTTPS certificate.

## Adding real artwork

1. Put image files in `images/` (PNG, JPG, or WebP).
2. Edit `js/gallery.js` and add or update a piece:

```js
{
  id: "my-piece",
  title: "My Piece",
  category: "drawing", // drawing | design | color
  year: "2026",
  medium: "Watercolor",
  src: "images/my-piece.jpg",  // real image
  palette: "ph-coral",         // used only if src is omitted
  motif: "leaf",
}
```

3. Commit and push.

## Editing copy

- Hero, about, and contact: `index.html`
- Contact email: search for `mailto:` in `index.html`
- Colors and fonts: `css/styles.css`

## Repo layout

```
index.html       # main page
css/styles.css
js/gallery.js    # artwork list + placeholders
js/main.js       # nav, filters, lightbox
images/          # real artwork files
assets/          # favicon etc.
CNAME            # custom domain for GitHub Pages
```
