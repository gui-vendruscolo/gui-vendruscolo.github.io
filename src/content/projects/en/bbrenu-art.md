---
title: Bbrenu portfolio
file: bbrenu-art.html
summary: A portfolio site for a pixel artist and indie game developer, with galleries by category and a retro terminal look.
icon: web
featured: true
order: 3
stack: [Astro, TypeScript, CSS, GitHub Pages]
cover: { webm: 'projects/bbrenu-art/site.webm', mp4: 'projects/bbrenu-art/site.mp4', poster: 'projects/bbrenu-art/poster.jpg', width: 1920, height: 1080, alt: 'Recording of the Bbrenu portfolio scrolling from the opening to the contact section, through the galleries.' }
links:
  - { label: 'Visit the site', href: 'https://bbrenu-art.github.io/' }
---

## The client

Bbrenu is a pixel artist and indie game developer. The work ranges from portraits and interface screens to isometric buildings, creatures, animation and ASCII art.

## The brief

A place of the artist's own to show this work to studios and clients, without relying on social media. The site had to sort the pieces by kind of work, keep the art in front, work well on phones and cost nothing to host.

## Design decisions

- **A retro terminal look.** A near-black background, a pixel font for headings and a monospaced one for text, headings like `// SELECTED WORKS` and a blinking cursor next to the name. The frame stays quiet and suits the pixel art instead of competing with it.
- **Each piece in a window.** The works sit in small windows with the file name in the bar, such as `portrait_01.png`, as if opened on an old system.
- **Galleries by category, with arrows.** There are seven rows: portraits, UI, architecture, animation, monsters, necro and ASCII. Portraits, UI and architecture open the gallery, and ASCII art closes it. The arrows only show up when a category has more pieces than fit in its row. ASCII art, which needs room to be read, shows one piece at a time.
- **A viewer.** Clicking a piece opens it larger, in a window with its file name. It closes with the X, a click outside or Esc.
- **An opening that makes way for the work.** The name fills the screen and, as the page scrolls, fades, grows a little and blurs while the gallery slides up over it.
- **Phones.** Each category shows one piece at a time. ASCII art becomes a column without arrows, and the contact list shows only the name of each network.

## Technical decisions

- **Astro, built static.** The site is a single page put together at build time. No framework runs in the browser: the page's JavaScript only handles the opening's scroll effect, the arrows, the viewer and the contact links.
- **The gallery builds itself from file names.** At build time, the site reads the image folder and groups each file by its name: `monster_02.png` goes into the "monster" category, in position 2. A new piece goes in just by uploading the file with the right name, and a new category appears the same way.
- **Light animation.** The opening reacts to scrolling inside `requestAnimationFrame`, with a passive listener. Pieces appear as they reach the screen, through an `IntersectionObserver`, each a little after the one before it.
- **Direct contact.** The links go to the artist's email, Instagram and LinkedIn. Clicking the email also copies the address and shows a notice right away.
- **Automatic publishing.** A GitHub Actions workflow builds the site and publishes it to GitHub Pages on every push to the main branch.

## Outcome

The portfolio is live at bbrenu-art.github.io, with 21 pieces in seven categories. Updating it takes no code: uploading images with the right names is enough, and that can be done on the GitHub website itself. Hosting costs nothing.
