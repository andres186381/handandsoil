#!/usr/bin/env python3
"""Pull the Substack RSS feed into posts.json (the browser can't read the feed directly: no CORS).
Run:  python3 update-feed.py      (or on a schedule / in a host's build hook)"""
import json, re, urllib.request, xml.etree.ElementTree as ET, html, email.utils
FEED = "https://handandsoil.substack.com/feed"
C = "{http://purl.org/rss/1.0/modules/content/}encoded"
req = urllib.request.Request(FEED, headers={"User-Agent": "Mozilla/5.0 handandsoil-site"})
root = ET.fromstring(urllib.request.urlopen(req, timeout=30).read())
posts = []
for i in root.iter("item"):
    link = i.findtext("link") or ""
    enc = i.find("enclosure")
    d = email.utils.parsedate_to_datetime(i.findtext("pubDate"))
    body = i.findtext(C) or ""
    body = re.sub(r"<(script|iframe|form)[\s\S]*?</\1>", "", body)  # keep the reader view plain
    posts.append({
        "slug": link.rstrip("/").split("/")[-1],
        "title": html.unescape(i.findtext("title") or ""),
        "subtitle": html.unescape(i.findtext("description") or ""),
        "date": d.strftime("%Y-%m-%d"),
        "url": link,
        "image": enc.get("url") if enc is not None else "",
        "html": body,
    })
json.dump({"updated": root.findtext("channel/lastBuildDate"), "posts": posts},
          open("posts.json", "w"), ensure_ascii=False)
print(f"{len(posts)} posts -> posts.json")
