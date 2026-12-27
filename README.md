# MChecklab Homepage (Static · GitHub Pages Ready)

Clean academic lab homepage inspired by [allanlab.org](https://www.allanlab.org/). Zero build step, zero external CDN dependencies, English default with optional Chinese toggle (`中文 / EN`), light/dark mode, and responsive layout.

## Directory Structure

```text
.
├── .nojekyll                  # Disable Jekyll on GitHub Pages
├── index.html                 # Homepage (equal-height intro + carousel + News | Directions, Highlights, People)
├── people.html                # Faculty, Postdoc, Ph.D., Master, Alumni (with modal profile details)
├── research.html              # Four illustrated research directions
├── artifacts.html             # Flagship tools (with awards) + Other tools
├── publications.html          # Year-grouped publications with filters, PDF/DOI/Artifact links & BibTeX
├── others.html                # Collaboration & Open Positions (TBD), Teaching, full News archive
├── tools/                     # Dedicated pages for flagship tools
│   ├── carat.html
│   ├── c2btor.html
│   ├── smartmc.html
│   └── agent-verifier.html
├── assets/                    # MChecklab wordmark, ECNU logo, research illustrations, member avatars
├── css/
│   └── style.css
└── js/
    ├── site.js                # Shared renderer, dark mode, language toggle, carousel, modal
    └── data/                  # Modular content files (edit only the file you need to avoid PR conflicts!)
        ├── site.js            # Brand, nav, homepage highlights, Others
        ├── people.js          # Faculty, Postdocs, Ph.D., Master, Alumni
        ├── research.js        # Homepage slides, direction links and Research page
        ├── tools.js           # Flagship tools (awards, overview, updates) & Other tools
        ├── publications.js    # Publications & categories
        ├── news.js            # News & announcements
        └── zh.js              # Optional Chinese translations (untranslated items fall back to English)
```

## Contributing via Pull Requests

Because data is split into separate files under `js/data/`, contributors rarely hit merge conflicts:

- **Add/update a member or avatar**: edit `js/data/people.js` (put portrait in `assets/avatars/`).
- **Add a paper**: prepend an entry in `js/data/publications.js`.
- **Post news / awards**: prepend an entry in `js/data/news.js` (tags: `"Award"`, `"Tool"`, `"Paper"`).
- **Update a flagship tool**: edit `js/data/tools.js` (`awards`, `updates`, `architecture.figure`, `relatedPapers`).
- **Update Chinese translation** *(optional)*: add matching key-value pairs in `js/data/zh.js`.

## Local Preview

```bash
cd /Users/west/Developer/lab-homepage
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## GitHub Organization Pages Deployment (`MChecklab`)

1. Organization: `https://github.com/MChecklab`
2. Create a public repo named **`mchecklab.github.io`** inside `MChecklab`.
3. Push this folder to `main` and confirm **Settings → Pages** is set to `Deploy from a branch` (`main` / `/ (root)`):

```bash
cd /Users/west/Developer/lab-homepage
git init
git add .
git commit -m "Initial MChecklab homepage"
git branch -M main
git remote add origin https://github.com/MChecklab/mchecklab.github.io.git
git push -u origin main
```

Once published, the homepage will be live at `https://mchecklab.github.io/`.

> Note: Members without uploaded portraits currently use temporary Pokémon placeholder avatars in `assets/avatars/`. Replace them with real photos and remove `isAvatarPlaceholder: true` in `js/data/people.js`.
