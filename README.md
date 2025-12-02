# Task Manager (VSCodePractice)

Small accessible task manager web app. Features:

- Add tasks (via form / Enter key)
- Mark tasks completed (checkbox)
- Delete tasks
- Clear completed tasks
- Tasks persist in `localStorage`

Files:

- `index.html` — semantic markup and structure
- `styles.css` — modern, responsive styles
- `app.js` — JS behavior: add, delete, toggle complete, persistence

How to run:

1. Open `index.html` in your browser (double-click or serve via a static server).

Optional (serve with Python):

```bash
# from this folder
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```

Accessibility notes:

- Uses semantic elements (`header`, `main`, `section`, `form`, `ul`)
- Buttons and inputs have accessible labels
- Focus styles and ARIA live regions help screen reader users
