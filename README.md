<<<<<<< HEAD
# Omar Salah — Portfolio

One-page portfolio: Next.js (App Router) + TypeScript + Tailwind CSS.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. On vercel.com choose **Add New → Project**, import the repo (Vercel detects Next.js; no settings to change).
3. Click **Deploy** — you get a `*.vercel.app` URL.

Or from the terminal: `npm i -g vercel && vercel` inside this folder, then `vercel --prod`.

## Editing

- **Projects, bio, links:** `data/projects.ts` — the only file you need to touch. Each project is one object.
- **Adding a project:** put a screenshot in `public/projects/`, then add an entry with `image: "/projects/your-file.jpg"`. The dashed "Next up" card is the placeholder for the dashboard + store project; replace that object with a real one when it ships.
- **Photo:** `public/omar-salah.jpg`, shown in the hero. Keep `profile.photo` in `data/projects.ts` pointing at it.
- **CV:** the Download CV button serves `public/cv/omar-salah-cv.pdf`. Replace that file with your own CV (keep the same filename, or update `profile.cv` in `data/projects.ts`).
- **Project screenshots:** homepage captures of each live site, stored in `public/projects/`.

## Theme

Light/dark follows the visitor's system setting and can be toggled from the header; the choice is remembered in `localStorage`.
=======
# omarsalah
>>>>>>> b8e73ec077aadf0fa4b4a3cf13bb8d60ef7c3d4b
