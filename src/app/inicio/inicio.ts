import { Component } from '@angular/core';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.html',
  styleUrls: ['./inicio.css']
})
export class Inicio{
  titulo: string = 'Página de Inicio';

  cambiarTitulo() {
    this.titulo = '¡Bienvenidos a Angular!';
  }
}