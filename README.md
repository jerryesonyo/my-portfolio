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

Deploy the static site to Vercel from the project root with:

```sh
vercel --prod
```

## Project data

Project cards are stored in the `projects` array near the top of `js/main.js`.
The first card links to the portfolio repository until a separate live project
URL is available.
