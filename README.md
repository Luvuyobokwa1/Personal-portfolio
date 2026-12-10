# LUVUY — Personal Portfolio

A dark, matrix-inspired single-page portfolio built with HTML, Tailwind CSS (CDN), and vanilla JavaScript. It highlights three GitHub projects — **b2b-client-portal**, **Sprezzatura**, and **RunnersClub** — with interactive CSS/JS mockups, a tech stack, skills, and a student/early-career achievement section.

## Run it

From this folder:

```bash
python3 -m http.server 4173
```

Then open:

```text
http://localhost:4173/
```

No build step is required. The page uses Tailwind's Play CDN and Google Fonts, so it needs internet access for those assets.

On Windows, you can also double-click `start.bat` — it opens the site and starts a local server on port 4173.

## Files

- `index.html` — page structure, project mockups, sections, modal
- `styles.css` — background layers, grid/scanlines, mockup styling, animations, responsive tweaks
- `app.js` — matrix rain, scroll reveals, counters, project modal, run-demo timer
- `start.bat` — Windows launcher for the local server
- `preview.png` — full-page visual preview
- `README.md` — this file

## Customize

### Links and identity

Open `app.js` and update the `SITE` object:

```js
const SITE = {
  github: "https://github.com/Luvuy",
  personalSite: "https://luvuy.github.io", // replace with your live personal URL
  repos: {
    b2b: "https://github.com/Luvuy/b2b-client-portal",
    sprezzatura: "https://github.com/Luvuy/Sprezzatura",
    runners: "https://github.com/Luvuy/RunnersClub"
  }
};
```

The current personal-site URL is a placeholder (`https://luvuy.github.io`). Replace it with the real link before sharing.

### Copy and content

Text lives directly in `index.html`. The project details/highlights/tags also live in the `PROJECTS` object in `app.js`, which powers the "Details" modal.

### Tech stack

The stack chips are a starting point for a modern web portfolio. Update them in `index.html` (and the modal data in `app.js`) to match the actual stack of each repository. The three repos are highlighted as B2B web app, brand/web experience, and community/event app.

## Interactions

- **Matrix rain** background (disabled when `prefers-reduced-motion` is set)
- **Scroll reveals** and animated dashboard counters
- **Project modal** with highlights, stack, repo link, and personal link
- **RunnersClub mockup**: press **Start run** to animate the timer and move the runner marker along the route
- **Mobile menu** and responsive layouts down to 390px

## Deploy

GitHub Pages is a good fit for this static site:

1. Push this folder to the `main` branch of a repository named `Personal-portfolio` (GitHub repo names can't contain spaces; this is the standard form of "Personal portfolio").
2. In repo settings, open **Pages**.
3. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Open the generated `https://<username>.github.io/Personal-portfolio/` URL.

## Design note

A Canva direction for the visual concept was generated with the Canva connector:

https://canva.link/rd4l5zm0qm5gb4a

The implemented page keeps the near-black background, matrix-green signal, grid/scanline texture, glassy cards, and browser-window mockups from that direction.