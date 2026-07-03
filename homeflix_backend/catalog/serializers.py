from rest_framework import serializers
from .models import Genre, Title, Episode

class GenreSerializer(serializers.ModelSerializer):
    class Meta:
        model = Genre
        fields = ['id', 'name']

class EpisodeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Episode
        fields = ['id', 'episode_number', 'season_number', 'hls_path', 'duration_seconds']

class TitleListSerializer(serializers.ModelSerializer):
    genres = GenreSerializer(many=True, read_only=True)

    class Meta:
        model = Title
        fields = ['id', 'name', 'content_type', 'genres', 'poster', 'banner', 'release_year']

class TitleDetailSerializer(serializers.ModelSerializer):
    genres = GenreSerializer(many=True, read_only=True)
    episodes = EpisodeSerializer(many=True, read_only=True)

    class Meta:
        model = Title
        fields = ['id', 'name', 'description', 'content_type', 'genres', 'poster', 'banner', 'release_year', 'episodes']