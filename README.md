# Jerry Esonyo - Portfolio

A responsive, developer-dashboard style portfolio built with semantic HTML,
CSS, and vanilla JavaScript.

## Folder structure

```text
my-portfolio/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── images/
│   └── profile.jpg
└── README.md
```

## Run locally

Open `index.html` directly in a browser, or start a local server:

```sh
python -m http.server 8000
```

Visit `http://localhost:8000`.

## Deployment

The site is deployed to GitHub Pages whenever changes are pushed to `main`.
For initial setup, set the repository's Pages source to **GitHub Actions** in
Settings → Pages. After deployment completes, visit
https://jerryesonyo.github.io/my-portfolio/.

## Project data

Project cards are stored in the `projects` array near the top of `js/main.js`.
The first card links to the portfolio repository until a separate live project
URL is available.
