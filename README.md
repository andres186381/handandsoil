# Hand & Soil — link-in-bio site
Plain static files, no build. Open with any static server: `python3 -m http.server 4180`.
- Links (Substack, donate, Instagram): the `window.SITE` block at the top of index.html.
- New posts: `python3 update-feed.py` rewrites posts.json from the Substack RSS (run it on a schedule or as the host's build command).
- New section (shop, events): copy a `<section class="block">` in index.html and add a nav link.
