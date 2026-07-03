# Spotify Clone

A Spotify-inspired music streaming web app built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Zustand**.

## Features
- Home feed with featured playlists and popular tracks
- Live search across tracks, artists, and playlists
- Playlist detail pages with track lists
- Create / delete playlists from the sidebar
- Like / unlike songs (Liked Songs page)
- Persistent bottom player: play/pause, next/prev, shuffle, repeat, seek, volume
- Sample audio streams (SoundHelix) and cover art (Unsplash) included as mock data

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run the dev server**
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure
```
spotify-clone/
├── src/
│   ├── app/                  # Next.js App Router pages
│   │   ├── layout.tsx        # Root layout (Sidebar + TopBar + Player)
│   │   ├── page.tsx          # Home page
│   │   ├── search/page.tsx   # Search page
│   │   ├── library/page.tsx  # Your Library page
│   │   ├── liked/page.tsx    # Liked Songs page
│   │   ├── playlist/[id]/page.tsx  # Playlist detail page
│   │   └── globals.css
│   ├── components/           # Sidebar, TopBar, Player, PlaylistCard, TrackList
│   ├── lib/                  # types.ts, mockData.ts
│   └── store/                # musicStore.ts (Zustand global state)
├── tailwind.config.ts
├── next.config.mjs
├── tsconfig.json
└── package.json
```

## Notes
- Audio playback uses free sample tracks from SoundHelix — swap `audioUrl` values in `src/lib/mockData.ts` for your own files or a real API.
- Cover images are pulled from Unsplash; `next.config.mjs` sets `images.unoptimized: true` so any external image URL works without extra config.
- State (playlists, liked songs, player) lives in memory via Zustand — it resets on page refresh. Add `zustand/middleware` `persist` if you want it saved to localStorage, or connect a real backend/database for accounts.

## Next Steps / Ideas
- Add authentication (NextAuth.js)
- Persist playlists/likes with a database (Postgres/Supabase/MongoDB)
- Drag-and-drop track reordering
- Real audio streaming API integration
- Lyrics panel / synced lyrics
