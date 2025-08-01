from django.contrib import admin
from .models import TipoGuerrero, Personaje, Batalla

@admin.register(TipoGuerrero)
class TipoGuerreroAdmin(admin.ModelAdmin):
    list_display = ['tipo', 'ataque', 'defensa', 'magia', 'vida']

@admin.register(Personaje)
class PersonajeAdmin(admin.ModelAdmin):
    list_display = ['nombre_personaje', 'usuario', 'tipo_guerrero', 'fecha_creacion']
    list_filter = ['tipo_guerrero', 'fecha_creacion']

@admin.register(Batalla)
class BatallaAdmin(admin.ModelAdmin):
    list_display = ['personaje1', 'personaje2', 'ganador', 'fecha_batalla']
    list_filter = ['fecha_batalla']
