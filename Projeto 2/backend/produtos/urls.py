from django.urls import path

from . import views

urlpatterns = [
    path('produtos/', views.api_produtos, name='produtos'),
    path('produtos/<int:produto_id>/', views.api_produto, name='produto'),
]
