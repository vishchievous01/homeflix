from django.contrib import admin

# Register your models here.
from django.contrib import admin
from .models import Genre, Title, Episode, Profile, WatchHistory

admin.site.register(Genre)
admin.site.register(Title)
admin.site.register(Episode)

admin.site.register(Profile)
admin.site.register(WatchHistory)