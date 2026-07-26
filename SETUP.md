# Portfolio Setup Guide — From Zero to Running Locally

This walks you through everything before GitHub/Vercel: installing tools, creating
the project, dropping in the code you were given, and seeing it live in your browser.

---

## 1. Install prerequisites

You need **Node.js** (which includes `npm`) and a code editor.

1. Go to [nodejs.org](https://nodejs.org) and download the **LTS** version (20.x or later).
2. Install it (Next, Next, Finish — defaults are fine).
3. Verify it worked. Open a terminal (Terminal on Mac, PowerShell/CMD on Windows,
   or the built-in terminal in VS Code) and run:

   ```bash
   node -v
   npm -v
   ```

   Both commands should print version numbers. If you get "command not found,"
   restart your terminal (or your computer) and try again.

4. Install **VS Code** if you don't already have an editor: [code.visualstudio.com](https://code.visualstudio.com)

---

## 2. Create the Next.js project

Navigate to wherever you want the project folder to live, then run:

```bash
npx create-next-app@latest my-portfolio
```

You'll be asked a series of questions — answer exactly like this:

```
Would you like to use TypeScript?        → No
Would you like to use ESLint?            → Yes
Would you like to use Tailwind CSS?      → Yes
Would you like to use `src/` directory?  → Yes
Would you like to use App Router?        → Yes
Would you like to customize the default import alias (@/*)? → No
```

This creates a `my-portfolio/` folder with Next.js, Tailwind, and the `src/` +
App Router structure already wired up — matching what all the code you were
given expects.

```bash
cd my-portfolio
```

---

## 3. Install the one extra dependency

Everything else Tailwind-related is already installed by `create-next-app`. You
only need one more package for the icons:

```bash
npm install lucide-react
```

---

## 4. Drop in the code

You were given these files. Create them at the exact paths shown (create any
folders that don't exist yet):

```
src/data/portfolioData.js

src/components/Navbar.jsx
src/components/Hero.jsx
src/components/Projects.jsx
src/components/Skills.jsx
src/components/Experience.jsx
src/components/Contact.jsx
src/components/Footer.jsx

src/app/layout.js       (overwrite the existing one)
src/app/page.js         (overwrite the existing one)
src/app/globals.css     (overwrite the existing one)
src/app/api/contact/route.js

tailwind.config.js      (overwrite the existing one)
```

> **Note on file extensions:** your original folder sketch listed components as
> `.js`, but the code uses `.jsx` (e.g. `Navbar.jsx`) since these files contain
> JSX markup — this is the standard convention and Next.js handles it
> automatically. If you'd rather keep `.js` everywhere, just rename the files;
> the imports (`@/components/Navbar`) work either way since the extension is
> omitted in imports.

In VS Code, the easiest way: right-click the `src` folder → **New Folder** /
**New File**, build out the structure above, then paste in each file's content.

---

## 5. Add your assets

Inside `public/`, add:

- `resume.pdf` — your resume, so the "Resume" button in the Hero works.
- `profile.jpg` — optional, if you later want to add a photo.
- `projects/` — a folder for project screenshots, if you add images to project cards later.

(The Resume button and social links are already wired up in
`src/data/portfolioData.js` — just make sure `resume.pdf` actually exists in
`public/`, since that's the file the button links to.)

---

## 6. Run it locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. You should
see your portfolio, dark theme and all. Edit any file and save — the page
hot-reloads instantly.

---

## 7. Personalize before you're done

Everything content-related lives in **one file**:
`src/data/portfolioData.js`. Open it and:

- Double-check the project GitHub links (right now they point at your GitHub
  profile root — update each to the specific repo URL once you've pushed those
  projects).
- Add live demo URLs to any project that has one.
- Add your X/Twitter link if you want that icon to appear (leave it blank to
  keep it hidden — the code auto-hides empty social links).
- Adjust the bio/tagline copy to taste.

---

## 8. Sanity-check the production build

Before you ever push to GitHub or deploy, confirm the strict production build
passes (this is exactly what Vercel will run):

```bash
npm run build
```

If this finishes without errors, you're in good shape for deployment. Any
lint/build errors will point to the exact file and line — fix those before
moving on to GitHub/Vercel (which you said you'll handle next).

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `Module not found: Can't resolve '@/components/...'` | Check `jsconfig.json` exists at the project root with the `@/*` path alias (created automatically by `create-next-app`, but included in your files too — make sure you didn't skip it). |
| Icons not showing | Confirm `lucide-react` is in `package.json` dependencies and you ran `npm install`. |
| Styles look unstyled/broken | Make sure `globals.css` is the one provided (with the `@tailwind` directives) and is imported in `layout.js`. |
| Fonts look like fallback system fonts | These load from Google Fonts at build time — make sure you have an internet connection during `npm run dev` / `npm run build`. |
| `npm run build` fails on an apostrophe/quote | Search the flagged file for a raw `'` or `"` inside JSX text and replace it with `&apos;` / `&quot;`, or wrap the string in `{"..."}`. |

You're all set — next steps (Git init, GitHub push, Vercel deploy) are on you
from here, as planned.
