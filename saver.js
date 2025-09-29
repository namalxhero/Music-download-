require('dotenv').config();
const express = require('express');
const ytdl = require('ytdl-core');
const fetch = require('node-fetch');
const path = require('path');
const {OAuth2Client} = require('google-auth-library');

const app = express();
app.use(express.static('public'));

const YT_API_KEY = process.env.YT_API_KEY;
const CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const oauthClient = new OAuth2Client(CLIENT_ID);

// Google ID token verify (optional)
async function verifyToken(idToken) {
  const ticket = await oauthClient.verifyIdToken({
      idToken,
      audience: CLIENT_ID,
  });
  const payload = ticket.getPayload();
  return payload;
}

// YouTube search
app.get('/api/search', async (req, res) => {
  const q = req.query.q || '';
  const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=10&q=${encodeURIComponent(q)}&key=${YT_API_KEY}`;
  const response = await fetch(url);
  const data = await response.json();
  res.json(data);
});

// MP3 download
app.get('/download', async (req, res) => {
  const videoUrl = req.query.url;
  if(!ytdl.validateURL(videoUrl)) return res.status(400).send('Invalid URL');

  res.header('Content-Disposition', 'attachment; filename="song.mp3"');
  ytdl(videoUrl, {filter:'audioonly', quality:'highestaudio'}).pipe(res);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

