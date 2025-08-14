GG’s Concession — Static Site (GitHub Pages Ready)
======================================================

Files
-----
- index.html  — Edit your text, images, and sections here.
- style.css   — Colors, fonts, layout, animations.
- script.js   — Small interactions (quote calculator, email, events loader).
- events.json — Edit this with your upcoming pop‑ups (no HTML required).

Editing the Pop‑Up Schedule
---------------------------
Open events.json and add items like this:

[
  {
    "date": "2025-09-01",
    "time": "11:00 AM – 3:00 PM",
    "title": "Community Pop‑Up",
    "location": "123 Main St, Placerville, CA",
    "notes": "Optional short note"
  }
]

Publish on GitHub Pages (Free)
------------------------------
1) Create a GitHub account (github.com) if you don’t have one.
2) Click the “+” at the top-right → “New repository” → name it: ggsconcession
3) Choose “Public”, click “Create repository”.
4) Drag-and-drop the four files (index.html, style.css, script.js, events.json) into the repo → Commit.
5) Go to: Settings → Pages → “Branch: main” → / (root) → Save.
6) Your site goes live at: https://YOUR-USER.github.io/ggsconcession/

Custom Domain (Optional)
------------------------
Later, buy a domain (e.g. ggsconcession.com) and in GitHub Pages → “Custom domain” follow the DNS instructions. No code changes needed.

Swapping Images
---------------
- The hero image is loaded from Unsplash (free). Replace the URL in index.html with your own photo at any time.
- You can also upload images to the repo in an /images folder and update the <img> src to your file path (e.g. images/hero.jpg).

Email
-----
- The “Book Now” button opens your email with details pre‑filled to ggsconcession@gmail.com.
- If you later add a form service (like Formspree), you can replace mailto logic in script.js easily.

Service Area Note
-----------------
- Text mentions the 70-mile radius from ZIP 95682. Update as needed.
