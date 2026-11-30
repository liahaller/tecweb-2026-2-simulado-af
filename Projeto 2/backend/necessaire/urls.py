from django.urls import path

from . import views

urlpatterns = [
    path('necessaire/', views.api_necessaire, name='necessaire'),
    path('necessaire/<int:item_id>/', views.api_item, name='item'),
    path('api/emails/', views.api_email, name='email'),
    path('api/emails/<str:email>/', views.api_promocional, name='promocional')
]
