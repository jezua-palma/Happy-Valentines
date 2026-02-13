# Valentine's Day Love Letter Website

## Overview
A romantic, interactive Valentine's Day website featuring a red velvet theme with an animated envelope that reveals a love letter. Built with pure HTML, CSS, and vanilla JavaScript - no frameworks or build tools needed.

## Recent Changes
- Organized project into clean separate files: index.html, css/styles.css, js/main.js
- Replaced Python server with a lightweight Node.js static file server (server.js)
- No frameworks, no build step, no dependencies

## Project Structure
```
/
  index.html       - Page markup (structure only, no inline styles or scripts)
  css/styles.css   - All styling, organized by section with clear comments
  js/main.js       - All interactivity (IIFE pattern, organized by feature)
  server.js        - Simple Node.js static file server for local dev
  images/          - 5 gallery photos
  package.json     - Minimal config (npm run dev starts the server)
```

## Key Features
- Floating heart animations and sparkle particles
- Interactive envelope with wax seal
- Scrollable love letter modal with parchment texture
- Auto-scrolling photo carousel (pauses on hover)
- Lightbox with keyboard navigation (arrows + Escape)
- YouTube background music with toggle button

## Deployment
- For GitHub Pages: push index.html, css/, js/, and images/ to a repo, enable Pages
- For any static host: upload those same folders - no build step required
- server.js is only needed for local preview, not for deployment
