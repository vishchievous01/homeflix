# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# HomeFlix 🎬

A self-hosted, Netflix-style streaming platform built from scratch — Django REST API backend, FFmpeg-powered adaptive bitrate streaming (HLS), and a React + Tailwind frontend replicating the Netflix UI/UX.

Built as a portfolio project to demonstrate full-stack development skills alongside a cybersecurity background (JWT auth, CORS hardening, and planned SIEM log integration).

---

## Features

- 🎥 Adaptive bitrate video streaming via FFmpeg → HLS transcoding
- 🖥️ Netflix-style UI — hero banner, horizontal scrolling rows, hover-scale cards, fullscreen player
- 🔐 JWT-based authentication (signup/login) with protected API endpoints
- 📦 Django REST Framework API serving titles, genres, and episodes
- 🎨 Tailwind CSS dark theme matching Netflix's visual language
- 🗄️ PostgreSQL/SQLite-backed catalog with admin panel for content management

## Tech Stack

**Backend:** Django, Django REST Framework, djangorestframework-simplejwt, django-cors-headers
**Frontend:** React (Vite), Tailwind CSS, Axios, hls.js
**Media Pipeline:** FFmpeg (HLS transcoding)
**Database:** SQLite (dev) — swappable to PostgreSQL for production

## Architecture

```
homeflix/
├── homeflix_backend/       # Django project config
├── catalog/                 # Django app — models, API, auth
│   ├── models.py            # Genre, Title, Episode, Profile, WatchHistory
│   ├── serializers.py       # DRF serializers
│   ├── views.py             # API viewsets + auth views
│   └── management/commands/transcode.py   # FFmpeg → HLS automation
├── media/                   # Transcoded HLS output + posters (gitignored)
├── frontend/                 # React + Vite app
│   └── src/
│       ├── components/       # Hero, Row, TitleCard, Player, Login
│       └── api.js            # Axios client with JWT interceptor
└── raw_videos/               # Source video files for transcoding (gitignored)
```

## Setup

### Backend

```bash
cd homeflix_backend
python -m venv venv
venv\Scripts\activate          # Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Transcoding a video

```bash
python manage.py transcode <episode_id> <path_to_video.mp4>
```

## Screenshots

_[Add screenshots here: login screen, homepage with hero banner, video player]_

## Roadmap / Next Steps

- [ ] Profile switcher UI ("who's watching" screen)
- [ ] Continue Watching row using `WatchHistory` model
- [ ] Login rate-limiting / lockout (django-axes)
- [ ] SIEM log ingestion for auth events (Wazuh integration)
- [ ] Multi-quality HLS renditions (adaptive bitrate ladder)

## Why This Project

Built to demonstrate practical full-stack development — Django/DRF API design, media processing pipelines, and modern React UI work — combined with security-conscious engineering practices (JWT auth, CORS policy, hardened headers) relevant to SOC/security analyst roles.
