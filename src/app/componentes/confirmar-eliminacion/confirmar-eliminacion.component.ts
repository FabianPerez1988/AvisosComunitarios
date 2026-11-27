import { Component } from '@angular/core';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  ModalController
} from '@ionic/angular';

@Component({
  selector: 'app-confirmar-eliminacion',
  templateUrl: './confirmar-eliminacion.component.html',
  styleUrls: ['./confirmar-eliminacion.component.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton
  ],
})
export class ConfirmarEliminacionComponent {

  constructor(
    private modalController: ModalController
  ) {}

  // Cerrar el modal sin eliminar la publicación.
  cancelar(): void {

    this.modalController.dismiss(false, 'cancelar');

  }

  // Confirmar la eliminación de la publicación.
  confirmar(): void {

    this.modalController.dismiss(true, 'confirmar');

  }

}
