from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.models import User
from django.contrib.auth import login
from django.contrib import messages
from django.http import JsonResponse
from .models import TipoGuerrero, Personaje, Batalla
import random

def home(request):
    return render(request, 'warriors/home.html')

def detalle_guerrero(request, tipo):
    try:
        guerrero = TipoGuerrero.objects.get(tipo=tipo)
        return render(request, 'warriors/detalle_guerrero.html', {'guerrero': guerrero})
    except TipoGuerrero.DoesNotExist:
        return redirect('warriors:home')

def registro(request):
    if request.method == 'POST':
        nombre_usuario = request.POST['nombre_usuario']
        email = request.POST['email']
        password = request.POST['password']
        tipo_guerrero_id = request.POST['tipo_guerrero']
        nombre_personaje = request.POST['nombre_personaje']
        
        # Crear usuario
        user = User.objects.create_user(
            username=nombre_usuario,
            email=email,
            password=password
        )
        
        # Crear personaje
        tipo_guerrero = TipoGuerrero.objects.get(id=tipo_guerrero_id)
        Personaje.objects.create(
            usuario=user,
            nombre_personaje=nombre_personaje,
            tipo_guerrero=tipo_guerrero
        )
        
        login(request, user)
        messages.success(request, '¡Registro exitoso!')
        return redirect('warriors:lista_jugadores')
    
    tipos_guerrero = TipoGuerrero.objects.all()
    return render(request, 'warriors/registro.html', {'tipos_guerrero': tipos_guerrero})

def lista_jugadores(request):
    personajes = Personaje.objects.all()
    mi_personaje = None
    if request.user.is_authenticated:
        mi_personaje = Personaje.objects.filter(usuario=request.user).first()
    
    return render(request, 'warriors/lista_jugadores.html', {
        'personajes': personajes,
        'mi_personaje': mi_personaje
    })

def batalla(request, personaje_id):
    if not request.user.is_authenticated:
        return redirect('warriors:registro')
    
    mi_personaje = Personaje.objects.filter(usuario=request.user).first()
    oponente = get_object_or_404(Personaje, id=personaje_id)
    
    if not mi_personaje:
        messages.error(request, 'Necesitas crear un personaje primero')
        return redirect('warriors:registro')
    
    return render(request, 'warriors/batalla.html', {
        'mi_personaje': mi_personaje,
        'oponente': oponente
    })

def resultado_batalla(request):
    if request.method == 'POST':
        mi_personaje_id = request.POST.get('mi_personaje_id')
        oponente_id = request.POST.get('oponente_id')
        
        mi_personaje = get_object_or_404(Personaje, id=mi_personaje_id)
        oponente = get_object_or_404(Personaje, id=oponente_id)
        
        # Lógica de combate usando combinatorias
        poder_mi_personaje = (
            mi_personaje.tipo_guerrero.ataque * 0.4 +
            mi_personaje.tipo_guerrero.defensa * 0.3 +
            mi_personaje.tipo_guerrero.magia * 0.3
        )
        
        poder_oponente = (
            oponente.tipo_guerrero.ataque * 0.4 +
            oponente.tipo_guerrero.defensa * 0.3 +
            oponente.tipo_guerrero.magia * 0.3
        )
        
        # Agregar factor aleatorio
        factor_aleatorio_mi = random.uniform(0.8, 1.2)
        factor_aleatorio_oponente = random.uniform(0.8, 1.2)
        
        poder_final_mi = poder_mi_personaje * factor_aleatorio_mi
        poder_final_oponente = poder_oponente * factor_aleatorio_oponente
        
        if poder_final_mi > poder_final_oponente:
            ganador = mi_personaje
            resultado = 'victoria'
        else:
            ganador = oponente
            resultado = 'derrota'
        
        # Guardar batalla
        Batalla.objects.create(
            personaje1=mi_personaje,
            personaje2=oponente,
            ganador=ganador
        )
        
        return JsonResponse({
            'resultado': resultado,
            'ganador': ganador.nombre_personaje,
            'poder_mi_personaje': round(poder_final_mi, 2),
            'poder_oponente': round(poder_final_oponente, 2)
        })