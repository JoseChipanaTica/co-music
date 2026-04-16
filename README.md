# CoMusic

An open-source platform for AI-powered music generation. CoMusic lets users create original songs from text prompts or images, powered by [Google Lyria](https://deepmind.google/models/lyria/) — DeepMind's state-of-the-art music generation model.

## Features

### Core

- **Text-to-music** — Enter a prompt describing a mood, genre, tempo, or scene and generate a full song
- **Image-to-music** — Upload any image and let the AI compose a track inspired by its visual content
- **Style & genre control** — Select from genres (lo-fi, classical, pop, jazz, etc.) and adjust energy, mood, and instrumentation
- **Song preview & playback** — Listen to generated tracks directly in the browser with a built-in audio player
- **Download** — Export generated songs as audio files (MP3 / WAV)

### User Experience

- **Prompt history** — Browse and replay previously used prompts
- **Favorites** — Save and organize your best generations
- **Shareable links** — Share a generated song with anyone via a public URL

### Platform

- **Song library** — Personal dashboard to manage all generated tracks
- **Usage credits** — Track API usage per user session

## Roadmap

| Status     | Feature                             |
| ---------- | ----------------------------------- |
| 🔜 Planned | Text-to-music generation (MVP)      |
| 🔜 Planned | Image-to-music generation           |
| 🔜 Planned | Built-in audio player with waveform |
| 🔜 Planned | Download as MP3 / WAV               |
| 🔜 Planned | User authentication & song library  |
| 💡 Future  | Style presets and genre selector    |
| 💡 Future  | Prompt history and favorites        |
| 💡 Future  | Shareable song links                |
| 💡 Future  | Collaborative playlists             |
| 💡 Future  | Mobile-responsive design            |
| 💡 Future  | API for third-party integrations    |

## Tech Stack

- [Next.js 16](https://nextjs.org/) — App framework
- [React 19](https://react.dev/) — UI library
- [Tailwind CSS 4](https://tailwindcss.com/) — Styling
- [Google Lyria](https://deepmind.google/models/lyria/) — AI music generation model

## Getting Started

### Prerequisites

- Node.js 18+
- A Google Lyria API key

### Installation

```bash
git clone https://github.com/your-org/co-music.git
cd co-music
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Contributing

Contributions are welcome. Open an issue or submit a pull request.

## License

MIT
