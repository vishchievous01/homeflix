from django.db import models
from django.contrib.auth.models import User

class Genre(models.Model):
    name = models.CharField(max_length=50)

    def __str__(self):
        return self.name

class Title(models.Model):
    CONTENT_TYPES = [('movie', 'Movie'), ('series', 'Series')]

    name = models.CharField(max_length=200)
    description = models.TextField()
    content_type = models.CharField(max_length=10, choices=CONTENT_TYPES)
    genres = models.ManyToManyField(Genre)
    poster = models.ImageField(upload_to='posters/')
    banner = models.ImageField(upload_to='banners/', blank=True, null=True)
    release_year = models.IntegerField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class Episode(models.Model):
    title = models.ForeignKey(Title, on_delete=models.CASCADE, related_name='episodes')
    episode_number = models.IntegerField(default=1)
    season_number = models.IntegerField(default=1)
    video_file = models.FileField(upload_to='videos/', blank=True, null=-True)
    hls_path = models.CharField(max_length=300, blank=True, null=True)
    duration_seconds = models.IntegerField(default=0)
    def __str__(self):
        return f"{self.title.name} S{self.season_number}E{self.episode_number}"

class Profile(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='profiles')
    name = models.CharField(max_length=50)
    avatar_color = models.CharField(max_length=7, default='#E50914') # hex color for avatar bg
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class WatchHistory(models.Model):
    profile = models.ForeignKey(Profile, on_delete=models.CASCADE, related_name='history')
    episode = models.ForeignKey(Episode, on_delete=models.CASCADE)
    progress_seconds = models.IntegerField(default=0)
    last_watched = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ('profile', 'episode')

    def __str__(self):
        return f"{self.episode.name} - {self.episode}"
