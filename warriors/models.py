from django.db import models
from django.contrib.auth.models import User

class TipoGuerrero(models.Model):
    TIPOS_CHOICES = [
        ('hechicero', 'Hechicero'),
        ('guerrero', 'Guerrero'),
        ('tanque', 'Tanque'),
    ]
    
    tipo = models.CharField(max_length=20, choices=TIPOS_CHOICES, unique=True)
    descripcion = models.TextField()
    ataque = models.IntegerField(default=10)
    defensa = models.IntegerField(default=10)
    magia = models.IntegerField(default=10)
    vida = models.IntegerField(default=100)
    
    def __str__(self):
        return self.get_tipo_display()

class Personaje(models.Model):
    usuario = models.ForeignKey(User, on_delete=models.CASCADE)
    nombre_personaje = models.CharField(max_length=100)
    tipo_guerrero = models.ForeignKey(TipoGuerrero, on_delete=models.CASCADE)
    fecha_creacion = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.nombre_personaje} ({self.tipo_guerrero})"

class Batalla(models.Model):
    personaje1 = models.ForeignKey(Personaje, on_delete=models.CASCADE, related_name='batallas_como_p1')
    personaje2 = models.ForeignKey(Personaje, on_delete=models.CASCADE, related_name='batallas_como_p2')
    ganador = models.ForeignKey(Personaje, on_delete=models.CASCADE, related_name='victorias', null=True)
    fecha_batalla = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.personaje1} vs {self.personaje2}"