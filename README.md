# Mehfil Live

Venue-based music site (Truck Driver, Salon, Shadi, Sagai, Tervi) with a live listener count using Socket.IO.

## Run on your computer
```
npm install
npm start
```
Open http://localhost:3000

## Add or change a venue
Edit `public/venues.json`. Each venue has: `id`, `emoji`, `name`, `title` (big Hindi heading), `subtitle`, `slogan`, `playlist` (YouTube playlist ID), `sky` (background gradient), `accent` (button colour) and `scene` (the built-in illustration: truck, salon, shadi, sagai or tervi).
To use your own picture as the background, put it in `public/img/` and add `"image": "/img/yourfile.jpg"` to that venue.
To use a different playlist, copy the part after `list=` in the playlist link.
Restart the server after changing the file.

## Deploy on Render (free)
1. Create a GitHub repository and push this folder to it.
2. On https://render.com choose New > Web Service and connect the repository.
3. Settings: Runtime `Node`, Build Command `npm install`, Start Command `npm start`, Instance Type `Free`.
   (Or choose New > Blueprint, and Render will read `render.yaml`.)
4. Deploy. Your site opens at `https://<your-service-name>.onrender.com`.

Notes on the free plan:
- The service sleeps after about 15 minutes with no visitors, and the first visit afterwards takes up to a minute to wake up. The live count restarts from zero after a sleep, which is normal.
- WebSockets work on Render, so no extra setup is needed.
- Free instances run one copy of the server, which is what the in-memory counter needs. Do not scale to more than one instance without adding Redis.
