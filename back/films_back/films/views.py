# films_back/films/views.py
from django.shortcuts import render
from rest_framework import generics
from films.models import Film
from films.serializers import FilmSerializer
from rest_framework import viewsets


class FilmViewSet(viewsets.ModelViewSet):
    serializer_class = FilmSerializer

    def get_queryset(self):
        queryset = Film.objects.all()
        tag = self.request.query_params.get('tag')
        tags = self.request.query_params.getlist('tags')

        if tag:
            queryset = queryset.filter(tags__name__iexact=tag)
        elif tags:
            queryset = queryset.filter(tags__name__in=tags).distinct()

        return queryset.order_by('id')

# class FilmListAPIView(generics.ListAPIView):
#     queryset = Film.objects.all()
#     serializer_class = FilmSerializer

# class FilmDetailAPIView(generics.RetrieveAPIView):
#     queryset = Film.objects.all()
#     serializer_class = FilmSerializer
