# Dr. Nickolas Dreher — Personal Academic Website

A professional academic CV website for Dr. Nickolas E.P. Dreher, MD, Hematology & Medical Oncology Fellow at Columbia University Irving Medical Center.

## Files

| File | Purpose |
|------|---------|
| `index.html` | All page content and structure |
| `style.css` | All styling (forest green theme) |
| `script.js` | Carousel, navbar, and scroll animations |
| `assets/` | Place headshot photo here (see below) |

---

## How to Publish for Free (GitHub Pages)

### Step 1 — Create a GitHub account
Go to [github.com](https://github.com) and sign up (free).

### Step 2 — Create a new repository
- Click the **+** button → **New repository**
- Name it: `nickolas-dreher` (or any name you like)
- Set it to **Public**
- Click **Create repository**

### Step 3 — Upload the files
- On the repository page, click **Add file → Upload files**
- Drag all three files into the uploader: `index.html`, `style.css`, `script.js`
- Click **Commit changes**

### Step 4 — Enable GitHub Pages
- Go to **Settings** (tab at the top of the repo)
- In the left sidebar, click **Pages**
- Under **Source**, select **Deploy from a branch**
- Under **Branch**, choose `main` and `/ (root)`
- Click **Save**

### Step 5 — Done!
After ~1 minute, your site will be live at:
`https://YOUR-GITHUB-USERNAME.github.io/nickolas-dreher/`

---

## How to Add a Headshot Photo

1. Create a folder called `assets` inside the website folder
2. Save the photo as `assets/headshot.jpg`
3. In `index.html`, find this comment block (around line 70):
   ```
   <!-- TO ADD A HEADSHOT: ... -->
   <div class="photo-placeholder"> ... </div>
   ```
4. Replace the entire `<div class="photo-placeholder">...</div>` block with:
   ```html
   <img src="assets/headshot.jpg" alt="Dr. Nickolas Dreher" />
   ```
5. Upload the `assets/` folder to GitHub alongside the other files

---

## How to Add the YouTube Video

1. Find the YouTube video URL (e.g., `https://www.youtube.com/watch?v=ABC123`)
2. Copy the video ID — the part after `v=` (e.g., `ABC123`)
3. In `index.html`, find the `<!-- TO EMBED THE YOUTUBE VIDEO: -->` comment (around line 245)
4. Replace the `<div class="video-placeholder">...</div>` block with:
   ```html
   <iframe
     width="100%"
     height="100%"
     src="https://www.youtube.com/embed/ABC123"
     title="NYC Community Cares — Colorectal Cancer Screening"
     frameborder="0"
     allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
     allowfullscreen>
   </iframe>
   ```

---

## How to Update Content (for AI agents or manual edits)

All content lives in `index.html` — it is structured with clear HTML comments marking each section:

- `<!-- NAVIGATION -->` — nav links
- `<!-- HERO -->` — name, title, badges
- `<!-- ABOUT -->` — bio paragraphs and stat cards
- `<!-- EDUCATION & TRAINING -->` — timeline items
- `<!-- PUBLICATIONS CAROUSEL -->` — each `<article class="pub-card">` is one publication
- `<!-- VIDEO / MEDIA -->` — video embed
- `<!-- SERVICE & LEADERSHIP -->` — service cards
- `<!-- CONTACT -->` — contact info and external links

To **add a publication**: copy an existing `<article class="pub-card">` block and update the content.
To **add an award badge**: use the `pub-card-award` class and add an `<div class="award-badge">` element.
To **change colors**: edit the CSS custom properties at the top of `style.css` (`:root { ... }`).

---

## Tech Stack

- Pure HTML5, CSS3, and vanilla JavaScript — no frameworks, no build tools
- Google Fonts (Playfair Display + Inter) via CDN
- Hosted on GitHub Pages (free, custom domain supported)
