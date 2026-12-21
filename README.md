# OICL Premium Calculator

An installable phone app (PWA) for indicative premiums on five Oriental health policies (Youth Eco Care, Sampoorna Swasthya Suraksha, Happy Family Floater, Super Health Top-Up and Mediclaim Insurance Policy (Individual)) and Bharat Griha Raksha home insurance. It is unofficial and not issued by The Oriental Insurance Company. Rates follow the published premium charts and prospectus, and are subject to underwriting.

## Files
- `index.html` – the calculator
- `admin.html` – rate editor for the owner (not linked from the app)
- `rates.json` – discounts, loadings and any rate tables you change
- `manifest.webmanifest`, `sw.js`, `*.png` – app name, offline support and icons
- `jspdf.umd.min.js` – makes the PDF quotes, also offline
- `OICL-Calculator-Guide.pdf`, `tutorial.mp4` – user guide and video, shown on the How to use page

## Upload or update (no Claude account needed for users)
1. Open your repository on GitHub (for example `nvkoicl/PREMIUM-CALCULATOR`).
2. Tap **Add file › Upload files**, choose all the files from this zip, then **Commit changes**. Files with the same name are replaced.
3. Under **Settings › Pages**, the source should be the `main` branch, `/ (root)`. The site is at `https://<your-username>.github.io/<repository>/`.
4. Phones that already have the app pick up the new version the next time they open it online (close and reopen once).

Anyone can open the link in a browser, with no Claude account, and the **Download PDF** button saves the quote straight to the phone. On Android Chrome, **Install app** (or ⋮ › Add to Home screen) adds it as an app that also works offline.

## Change the rates (owner only)
1. Open `https://<your-username>.github.io/<repository>/admin.html`.
2. Pick a table, edit or paste the rates, and tap **Use these rates**. Change rules if needed.
3. Tap **Download rates.json**.
4. In this repository tap **Add file › Upload files**, choose the new `rates.json`, then **Commit changes**.

Only people with write access to this repository can change the rates. Agents' apps pick up the new file the next time they open online. Rates changed in the Claude version of the calculator do not carry over: change them here as well.

## Changing the app itself
If you upload a new `index.html`, also change `VERSION` at the top of `sw.js` so phones refresh their saved copy.
