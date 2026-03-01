# 🎵 Spotify Album Finder App
## React + Vite

A React application that allows users to search for an artist and view all their albums using the Spotify Web API.

## 🚀 Features

- Search any artist
- Fetch albums using Spotify API
- Displays album cover, name, release date
- Direct link to album on Spotify
- Responsive grid layout

---

## 🛠 Tech Stack

- React (Vite)
- React Bootstrap
- Spotify Web API
- Fetch API
- CSS Grid (responsive layout)

---

## 🔐 Environment Variables

This project uses Spotify Client Credentials flow.

You must create your own Spotify Developer App to run this project.

### 1️⃣ Create Spotify App

Go to:
https://developer.spotify.com/dashboard

Create a new app and obtain:

- Client ID
- Client Secret

---

### 2️⃣ Create `.env` file

In the root directory:
Add:

VITE_CLIENT_ID=your_spotify_client_id  
VITE_CLIENT_SECRET=your_spotify_client_secret

---

## 📦 Installation

```bash
git clone https://github.com/DesmondJS/Spotify_Album_Finder.git
cd Spotify_Album_Finder
npm install
npm run dev
```

---

## ⚠ Important Notes

- Do NOT expose your Client Secret publicly.
- .env is included in .gitignore.
- If you encounter 429 Too Many Requests, wait before retrying.
