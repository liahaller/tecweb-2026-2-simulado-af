from django.urls import path

from . import views

urlpatterns = [
    path('produtos/<int:produto_id>/avaliacoes/', views.api_avaliacoes, name='avaliacoes'),
]
