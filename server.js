const path = require('path');
const fs = require('fs');
const http = require('http');
const express = require('express');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const venuesPath = path.join(__dirname, 'public', 'venues.json');
const venues = JSON.parse(fs.readFileSync(venuesPath, 'utf8'));
const venueIds = new Set(venues.map((v) => v.id));

// socket.id -> { venue, playing }
const clients = new Map();

app.get('/healthz', (req, res) => res.send('ok'));
app.use(express.static(path.join(__dirname, 'public')));

function snapshot() {
  const perVenue = {};
  venues.forEach((v) => (perVenue[v.id] = { online: 0, listening: 0 }));
  let listening = 0;
  for (const c of clients.values()) {
    if (!c.venue) continue;
    perVenue[c.venue].online += 1;
    if (c.playing) {
      perVenue[c.venue].listening += 1;
      listening += 1;
    }
  }
  return { online: clients.size, listening, perVenue };
}

// Send at most one update per second, however many people join or leave.
let dirty = false;
setInterval(() => {
  if (!dirty) return;
  dirty = false;
  io.emit('stats', snapshot());
}, 1000);

io.on('connection', (socket) => {
  clients.set(socket.id, { venue: null, playing: false });
  socket.emit('stats', snapshot());
  dirty = true;

  socket.on('join', (venueId) => {
    const c = clients.get(socket.id);
    if (!c || !venueIds.has(venueId)) return;
    c.venue = venueId;
    c.playing = false;
    dirty = true;
  });

  socket.on('playing', (flag) => {
    const c = clients.get(socket.id);
    if (!c) return;
    c.playing = flag === true;
    dirty = true;
  });

  socket.on('disconnect', () => {
    clients.delete(socket.id);
    dirty = true;
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Mehfil Live running on port ${PORT}`));
