import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonItem,
  IonInput,
  IonTextarea,
  IonText,
  IonLabel
} from '@ionic/angular';

import { Publicacion } from '../../modelos/publicacion';
import { Publicaciones } from '../../servicios/publicaciones';
import { CapturaFotoComponent } from '../../componentes/captura-foto/captura-foto.component';

@Component({
  selector: 'app-nueva-publicacion',
  templateUrl: './nueva-publicacion.page.html',
  styleUrls: ['./nueva-publicacion.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonItem,
    IonInput,
    IonTextarea,
    IonText,
    IonLabel,
    CapturaFotoComponent
  ],
})
export class NuevaPublicacionPage {

  titulo: string = '';
  descripcion: string = '';
  fotografia: string = '';
  mensajeError: string = '';
  guardando: boolean = false;

  constructor(
    private publicaciones: Publicaciones,
    private router: Router
  ) {}

  // Recibir la fotografía desde el componente hijo.
  recibirFotografia(fotografia: string): void {
    this.fotografia = fotografia;
  }

  // Validar y guardar la publicación.
  async guardarPublicacion(): Promise<void> {

    if (this.guardando) {
      return;
    }

    this.mensajeError = '';

    // Validar el título.
    if (this.titulo.trim().length < 5) {
      this.mensajeError =
        'El título debe contener al menos 5 caracteres.';
      return;
    }

    // Validar la descripción.
    if (this.descripcion.trim().length < 20) {
      this.mensajeError =
        'La descripción debe contener al menos 20 caracteres.';
      return;
    }

    // Validar que la fotografía sea obligatoria.
    if (!this.fotografia.trim()) {
      this.mensajeError =
        'Debes capturar una fotografía antes de guardar la publicación.';
      return;
    }

    this.guardando = true;

    const nuevaPublicacion: Publicacion = {
      id: Date.now(),
      titulo: this.titulo.trim(),
      descripcion: this.descripcion.trim(),
      fecha: new Date().toISOString(),
      fotografia: this.fotografia
    };

    try {

      await this.publicaciones.agregarPublicacion(
        nuevaPublicacion
      );

      this.titulo = '';
      this.descripcion = '';
      this.fotografia = '';

      await this.router.navigateByUrl('/home');

    } catch (error) {

      this.mensajeError =
        'No fue posible guardar la publicación.';

      console.error(error);

    } finally {

      this.guardando = false;

    }
  }

  // Regresar a la página principal.
  volverInicio(): void {
    this.router.navigateByUrl('/home');
  }
}