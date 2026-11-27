import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonButton,
  IonImg
} from '@ionic/angular';

import { Publicacion } from '../../modelos/publicacion';

@Component({
  selector: 'app-publicacion',
  templateUrl: './publicacion.component.html',
  styleUrls: ['./publicacion.component.scss'],
  imports: [
    CommonModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonButton,
    IonImg
  ],
})
export class PublicacionComponent {

  // Recibir los datos de la publicación.
  @Input() publicacion!: Publicacion;

  // Comunicar la solicitud de eliminación.
  @Output() solicitarEliminar = new EventEmitter<number>();

  // Enviar el identificador de la publicación.
  eliminarPublicacion(): void {
    this.solicitarEliminar.emit(this.publicacion.id);
  }

}