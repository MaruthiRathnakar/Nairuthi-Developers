# Nairuthi Developers — Website Project Notes

> **For Claude:** This is the source of truth for the Nairuthi Developers website project. Read this file at the start of every new session involving this folder. It captures all design decisions, file locations, configuration constants, and common change recipes. After making any change for the client, append an entry to the **Change Log** at the bottom.

---

## 1. Client & Project Snapshot

| | |
|---|---|
| **Client** | Nairuthi Developers, Bellary |
| **Industry** | Real estate — layout development & gated villa communities |
| **Years in business** | 15+ (since 2010) |
| **Projects delivered** | 20+ layouts |
| **Flagship project** | CLR Smart City — Gated Villa Community, Bellary |
| **Notable project** | Delhi Public School, Kappagal Road, Bellary (institutional) |
| **YouTube channel** | https://www.youtube.com/@nairuthidevelopers9868/videos |
| **Featured video** | https://www.youtube.com/watch?v=rfzeSE5MQQ4 (CLR Smart City walkthrough) |
| **Inspiration site** | https://www.mkbdevelopers.in/home |
| **Project owner** | Maruthi (marsum097@gmail.com) |

---

## 2. Files in This Folder

| File | Purpose |
|---|---|
| `nairuthi-developers.html` | **The live site.** Single-file React app (React + Tailwind + Babel via CDN). This is what gets opened in browsers and shared via ngrok / Netlify. Edit this for any change. |
| `NairuthiDevelopers.jsx` | The same site as a clean React component, for future Next.js / Vite deployment. Keep in sync with the HTML version when making major changes. |
| `PROJECT_NOTES.md` | This file. Always update the Change Log when editing. |

---

## 3. Design System (already locked in)

| Element | Value |
|---|---|
| **Theme** | Modern luxury — dark navy + gold accents |
| **Primary background** | `bg-slate-950` (#020617) |
| **Surface / cards** | `bg-slate-900` (#0f172a) |
| **Accent (gold)** | `amber-400` to `amber-600` gradient (#fbbf24 → #d97706) |
| **Body text** | `text-slate-300` / `text-slate-200` |
| **Muted text** | `text-slate-400` / `text-slate-500` |
| **Font** | Inter (loaded from Google Fonts) |
| **Heading weight** | `font-black` (900) |
| **Border radius** | `rounded-2xl` for cards, `rounded-full` for buttons |
| **Hover shadow** | `shadow-amber-900/20` or `shadow-amber-500/30` |

**Keep all changes consistent with this palette.** If the client asks for a new color, update this table.

---

## 4. Site Structure (sections in order)

1. **Fixed Nav** — transparent → solid on scroll, mobile hamburger
2. **Hero (`#home`)** — Tagline "Crafting Landmarks of Bellary", stats (15+ years, 20+ layouts, 2000+ families, 10+ awards), CTA buttons, video play-card (right side)
3. **About (`#about`)** — 15-year legacy, 4 checkmark bullets, "15+ Years of Trust" floating badge
4. **Projects (`#projects`)** — Interactive switcher with 4 projects: CLR Smart City, DPS Kappagal Road, Nairuthi Greens, Nairuthi Heritage Enclave
5. **Walkthrough (`#videos`)** — Full-width video poster, plays in-place on click
6. **Services (`#services`)** — 6 service cards
7. **Gold CTA strip** — "Book Site Visit"
8. **Contact (`#contact`)** — Address/phone/email + enquiry form with success state
9. **Footer** — Brand, quick links, contact

---

## 5. Configuration Constants

All editable constants live at the **top of the `<script>` block** inside `nairuthi-developers.html` (search for `=== CONFIG ===`):

```js
const FEATURED_VIDEO_ID = "rfzeSE5MQQ4";   // YouTube video ID
const CUSTOM_THUMBNAIL  = "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1600&q=85&auto=format&fit=crop";
const CHANNEL_URL       = "https://www.youtube.com/@nairuthidevelopers9868/videos";
```

| Constant | What it does |
|---|---|
| `FEATURED_VIDEO_ID` | The 11-character YouTube ID that plays in both video cards. Get from `youtube.com/watch?v=XXXXXXXXXXX`. |
| `CUSTOM_THUMBNAIL` | Image shown before user clicks play. Can be a URL or a local file like `"./clr-photo.jpg"`. Set to `""` to use YouTube's auto-thumbnail. |
| `CHANNEL_URL` | Where social icons and "See all on YouTube" buttons link. |

**Placeholders that still need replacing (when client provides real info):**
- Phone: `+91 XXXXX XXXXX` (appears in Contact section and Footer)
- Email: `info@nairuthidevelopers.com`
- Office address: `Nairuthi Developers, Bellary, Karnataka — 583101`
- Social media icons (Facebook, Instagram, LinkedIn) — currently all link to the YouTube channel as a fallback

---

## 6. How-to-Edit Cheat Sheet

> Open `nairuthi-developers.html` in any text editor and use Ctrl/Cmd+F to find the strings below.

### Change phone number
**Find:** `+91 XXXXX XXXXX` (appears twice — Contact section + Footer)
**Replace** both with the real number.

### Change email
**Find:** `info@nairuthidevelopers.com` (appears twice)
**Replace** both with the real email.

### Change office address
**Find:** `Bellary, Karnataka — 583101`
**Replace** with the actual address.

### Change the featured YouTube video
1. Get the new video URL from YouTube (e.g. `https://www.youtube.com/watch?v=NEW_ID_HERE`)
2. Copy the part after `v=` (11 characters)
3. **Find:** `const FEATURED_VIDEO_ID = "rfzeSE5MQQ4";`
4. Replace `rfzeSE5MQQ4` with the new ID
5. The thumbnail will auto-update if `CUSTOM_THUMBNAIL` is empty.

### Change the video thumbnail
**Find:** `const CUSTOM_THUMBNAIL = `
**Replace** the URL with:
- a different web image URL, **or**
- `"./your-image.jpg"` after dropping `your-image.jpg` into this folder, **or**
- `""` to use the auto YouTube thumbnail

### Add a new project to the Projects section
**Find:** `const projects = [`
**Add a new object** at the end of the array (before `];`):

```js
{
  title: "Project Name",
  tag: "Residential Layout",            // category shown above title
  location: "Bellary",
  status: "Ongoing",                     // shown as pill on hero image
  desc: "One-paragraph description.",
  img: "https://...image-url.jpg",       // 1200x800 ideal
  highlights: ["Feature 1","Feature 2","Feature 3","Feature 4"]
},
```

### Change stats (years, layouts, families, awards)
**Find:** `const stats = [`
Edit any `value` or `label` directly.

### Edit a service card
**Find:** `const services = [`
Each object has `icon`, `title`, `desc`. Available icons already imported: `Compass, Building2, Home, Trees, Award, Users`.

### Change the gold accent color
**Find/Replace All:** `amber-` → `emerald-` (for green) or `rose-` (for pink) or `sky-` (for blue). Be careful — there are many occurrences.

### Update the hero tagline
**Find:** `Crafting <span` — the headline is right after. Three lines wrapped together.

### Update the hero background image
**Find:** `photo-1600596542815-ffad4c1539a9` and replace the full Unsplash URL with another image URL.

---

## 7. Deployment & Sharing Guide

### Preview locally (just for testing)
Double-click `nairuthi-developers.html` — it opens in the default browser.
**Limitation:** YouTube embed throws Error 153 on `file://` protocol. Use the local server method below to test video playback.

### Preview with the video working (local web server)
```bash
cd "/Users/sumanh/Documents/Claude/Projects/Nairuthi-Website"
python3 -m http.server 8000
```
Then visit **http://localhost:8000/nairuthi-developers.html** in any browser.

### Share with a remote user (ngrok — temporary URL)
Requires one-time setup: `brew install ngrok` and authtoken from https://dashboard.ngrok.com/get-started/your-authtoken

Run the local server above, then in another Terminal:
```bash
ngrok http 8000
```
Copy the `https://...ngrok-free.app` URL from ngrok output, append `/nairuthi-developers.html`, and share.
**Caveat:** Link dies when either terminal stops. URL changes on every ngrok restart.

### Deploy to a permanent URL (Netlify Drop — recommended)
1. Go to https://app.netlify.com/drop
2. Drag `nairuthi-developers.html` onto the page
3. Get a permanent URL like `https://random-name.netlify.app` in seconds
4. Free, doesn't require your Mac to be on, can be upgraded to a custom domain later

### Deploy as a real React app (future, when ready)
The `NairuthiDevelopers.jsx` file is ready to drop into a Vite or Next.js project. Run `npm i lucide-react` and import the default export.

---

## 8. Known Issues & Gotchas

- **YouTube Error 153 on `file://`** — the video won't play if the HTML is opened by double-clicking. Always use the local server (port 8000) or a deployed URL.
- **YouTube embed disabled by channel owner** — if a video shows "Watch video on YouTube" error, the channel owner must enable embedding in YouTube Studio → Content → video → Show More → check "Allow embedding".
- **Uploads playlist embed is blocked** — YouTube does not allow embedding the auto `UUxxxxx` uploads playlist. Always use a specific video ID or a manually created public playlist.
- **Inter font requires internet** — the page pulls fonts and React from CDN. Won't render correctly fully offline.

---

## 9. Future Enhancement Ideas (suggested, not built)

- Replace stock Unsplash images with real CLR Smart City photos when the client provides them
- Add a dedicated CLR Smart City **landing page** (`clr-smart-city.html`) with amenities, floor plans, and booking form
- Add a **photo gallery** with lightbox for each project
- WhatsApp click-to-chat floating button (`https://wa.me/91XXXXXXXXXX`)
- Google Maps embed in the Contact section showing office location
- Plot booking PDF brochure download link
- Add a **testimonials** carousel from happy families
- Multilingual support (English + Kannada + Telugu)

---

## 10. Change Log

> **Append a new entry every time the site is modified.** Format: `### YYYY-MM-DD — short summary`

### 2026-05-27 — Initial build
- Built single-file React site (`nairuthi-developers.html`) and clean JSX component (`NairuthiDevelopers.jsx`)
- Modern luxury theme: dark navy + gold accents, Inter font
- Sections: Nav, Hero, About, Projects (4 entries), Walkthrough video, Services (6 cards), Gold CTA, Contact form, Footer
- Wired YouTube video `rfzeSE5MQQ4` (CLR Smart City) for in-place playback
- Added custom thumbnail override (currently using an Unsplash luxury villa image)
- All contact info uses placeholders pending real values
- Documented local server + ngrok + Netlify deployment paths
- Moved project from temp folder to `~/Documents/Claude/Projects/Nairuthi-Website/`

---
