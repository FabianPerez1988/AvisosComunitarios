import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonButton,
  IonText,
  IonSpinner
} from '@ionic/angular';

import { Camara } from '../../servicios/camara';

@Component({
  selector: 'app-captura-foto',
  templateUrl: './captura-foto.component.html',
  styleUrls: ['./captura-foto.component.scss'],
  imports: [
    CommonModule,
    IonButton,
    IonText,
    IonSpinner
  ],
})
export class CapturaFotoComponent {

  fotografia: string = '';
  mensajeError: string = '';
  capturando: boolean = false;

  @Output() fotografiaCapturada = new EventEmitter<string>();

  constructor(private camara: Camara) {}

  // Capturar una fotografía.
  async tomarFotografia(): Promise<void> {

    if (this.capturando) {
      return;
    }

    this.mensajeError = '';
    this.capturando = true;

    try {

      const imagen = await this.camara.tomarFotografia();

      if (imagen) {
        this.fotografia = imagen;
        this.fotografiaCapturada.emit(this.fotografia);
      }

    } catch (error) {

      this.mensajeError = 'No fue posible capturar la fotografía.';
      console.error(error);

    } finally {

      this.capturando = false;

    }

  }

}