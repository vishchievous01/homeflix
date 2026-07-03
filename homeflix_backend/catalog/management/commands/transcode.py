import os
import subprocess
from django.core.management.base import BaseCommand
from django.conf import settings
from catalog.models import Episode


class Command(BaseCommand):
    help = 'Transcode a raw video file into HLS and link it to an Episode'

    def add_arguments(self, parser):
        parser.add_argument('episode_id', type=int)
        parser.add_argument('source_path', type=str)

    def handle(self, *args, **options):
        episode_id = options['episode_id']
        source_path = options['source_path']

        try:
            episode = Episode.objects.get(id=episode_id)
        except Episode.DoesNotExist:
            self.stderr.write(f"Episode {episode_id} not found")
            return

        if not os.path.exists(source_path):
            self.stderr.write(f"Source file not found: {source_path}")
            return

        output_dir = os.path.join(settings.MEDIA_ROOT, 'hls', f'episode_{episode_id}')
        os.makedirs(output_dir, exist_ok=True)
        output_playlist = os.path.join(output_dir, 'index.m3u8')

        self.stdout.write(f"Transcoding episode {episode_id}...")

        cmd = [
            'ffmpeg', '-i', source_path,
            '-c:v', 'libx264', '-c:a', 'aac',
            '-start_number', '0',
            '-hls_time', '10',
            '-hls_list_size', '0',
            '-f', 'hls',
            output_playlist
        ]

        result = subprocess.run(cmd, capture_output=True, text=True)

        if result.returncode != 0:
            self.stderr.write(f"FFmpeg failed: {result.stderr[-500:]}")
            return

        episode.hls_path = f'hls/episode_{episode_id}/index.m3u8'
        episode.save()

        self.stdout.write(self.style.SUCCESS(f"Done. HLS path saved: {episode.hls_path}"))