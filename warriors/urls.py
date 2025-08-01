from django.urls import path
from . import views

app_name = 'warriors'

urlpatterns = [
    path('', views.home, name='home'),
    path('guerrero/<str:tipo>/', views.detalle_guerrero, name='detalle_guerrero'),
    path('registro/', views.registro, name='registro'),
    path('jugadores/', views.lista_jugadores, name='lista_jugadores'),
    path('batalla/<int:personaje_id>/', views.batalla, name='batalla'),
    path('resultado_batalla/', views.resultado_batalla, name='resultado_batalla'),
]