# Simple Web App — Todo

A minimal static web app demonstrating a small Todo list using HTML, CSS and vanilla JavaScript. Todos persist in `localStorage`.

## Files

- `index.html` — main page
- `styles.css` — basic styles
- `app.js` — todo logic (add/delete, mark done)

## Run locally

You can open `index.html` directly in your browser (double-click). For a local HTTP server (recommended):

PowerShell (Windows):

```powershell
cd "c:\Users\HP\OneDrive\Desktop\New folder (3)\Simple_project"
python -m http.server 8000
```

or (if `python` maps to Python 2)

```powershell
cd "c:\Users\HP\OneDrive\Desktop\New folder (3)\Simple_project"
py -3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Next steps

- Add editing of todos
- Add filtering (active/completed)
- Convert to a single-file PWA or bundle with a toolchain
- Deploy to GitHub Pages

If you want, I can add a Node-based dev server, or convert this into a React starter.
