# Homeflix • Local video streaming

Homeflix connects a React catalogue to a Django REST API. A Django management command uses FFmpeg to convert a source video into an HLS stream for an existing episode.

```mermaid
flowchart TD
    A[Local video] --> B[FFmpeg transcode command]
    B --> C[HLS playlist and segments]
    B --> D[Episode record]
    D --> E[Django catalogue API]
    E --> F[React player]
    C --> F
```

## Backend

From the repository root, enter the backend directory and activate a Python virtual environment. Install FFmpeg separately and confirm that `ffmpeg -version` works in the same terminal.

```sh
cd homeflix_backend
python -m pip install -r requirements.txt
python manage.py check
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver 127.0.0.1:8000
```

The [catalogue router](homeflix_backend/catalog/urls.py) exposes titles, genres and authentication under `/api/`. The [frontend client](frontend/src/api.js) expects this local address.

## Prepare a test stream

Use a short video you own and an existing test episode. In another activated terminal inside `homeflix_backend`, replace the example ID and path with your own values.

```sh
python manage.py transcode 1 "/path/to/sample.mp4"
```

The [command](homeflix_backend/catalog/management/commands/transcode.py) looks up the episode before processing the source. If the episode is missing, check the database and ID. If playback stalls, check that both the playlist and its segments are served successfully.

## Frontend status

[React sources](frontend/src/) include a [player](frontend/src/components/Player.jsx) using hls.js and an Axios client. The frontend package manifest is missing from this snapshot, so npm cannot reproduce the build from a clean checkout. Restore the matching manifest and lockfile before attempting the Vite build.

Keep private media and browser tokens out of logs and screenshots. Test access to media URLs separately from catalogue authentication.

## Roadmap / Next Steps

- [ ] Profile switcher UI ("who's watching" screen)
- [ ] Continue Watching row using `WatchHistory` model
- [ ] Login rate-limiting / lockout (django-axes)
- [ ] SIEM log ingestion for auth events (Wazuh integration)
- [ ] Multi-quality HLS renditions (adaptive bitrate ladder)

