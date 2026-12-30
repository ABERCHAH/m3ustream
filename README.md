# M3U Stream

Astro blog about IPTV and M3U playlists. Needs Node 22.12 or newer.

    npm install
    npm run dev      # work on it at http://localhost:4321
    npm run build    # makes images, builds to dist/, runs the SEO check

## Change the basics
Edit `src/site.config.mjs`: name, domain, email, author and topics. Page details and image watermarks follow.

## Add an article
Add a Markdown file to `src/content/posts/`. The file name becomes the web address. Copy the top block from an existing post.
`art` picks the picture: tv, lock, compare, antenna, encoder, playlist, stick, remote, player, shield, rack, server, guide, buffer, laptop, phone, swap, ball, book.
To add a diagram, describe it in `scripts/diagrams.json` and copy the <figure> line from another post.
Set `updatedDate` only when the content really changes.

## Publish
On Vercel: run `npx vercel --prod` in this folder. `vercel.json` holds the settings. After you add your domain in Vercel, run it again so the pages use the new address and allow indexing.

Host `dist/` on any other static host. Build command `npm run build`, output folder `dist`.
Then add the site to Google Search Console and submit `/sitemap-index.xml`.

## Before launch
- Add a sentence about your own IPTV experience to the About page.
- Update Privacy and Disclosure before adding analytics, ads or affiliate links.

## Design toolkit
`.claude/skills/ui-ux-pro-max` is from github.com/nextlevelbuilder/ui-ux-pro-max-skill (MIT).
