# Yasat-website

This is a website that I created with the help of AI.
The focus is to learn how to handle AI agents and to make beautiful website ..
This is my very first website and I'm still working on it..
Improvements will be there..Insha'Allah

## Files

- frontend/index.html: structure and text
- frontend/portfolio.html: add real projects here
- frontend/style.css: colours, layout, mobile design
- frontend/script.js: menu and contact form
- backend/server.js: serves the site and emails form messages

## Run it
1. Install Node.js (LTS).
2. `cd backend` then `npm install`
3. Open `backend/.env` and fill it in. Never share or upload this file. For Gmail, turn on 2-Step Verification and create an App Password.
4. `npm start`, then open http://localhost:3000 (opening index.html directly will not send email).

## How the parts talk
script.js sends the form as JSON to `/api/contact`. server.js checks it, emails it, and replies with a message the page shows.

## Before going live
- A domain is optional. Once you have one, add canonical URLs, og:url, og:image and sitemap.xml.
- Replace or remove the sample companies and testimonials.
- Use a host that runs Node.js.
- Test email, links, WhatsApp and a phone screen.
