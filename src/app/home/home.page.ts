import { Component, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonText,
  IonList,
  ModalController
} from '@ionic/angular';

import { Publicacion } from '../modelos/publicacion';
import { Publicaciones } from '../servicios/publicaciones';
import { PublicacionComponent } from '../componentes/publicacion/publicacion.component';
import { ConfirmarEliminacionComponent } from '../componentes/confirmar-eliminacion/confirmar-eliminacion.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonText,
    IonList,
    PublicacionComponent
  ],
})
export class HomePage {

  listaPublicaciones: Publicacion[] = [];

  constructor(
    private publicaciones: Publicaciones,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private modalController: ModalController,
    private ngZone: NgZone
  ) {}

  // Actualizar las publicaciones al ingresar a la pantalla.
  async ionViewWillEnter(): Promise<void> {

    await this.cargarPublicaciones();

  }

  // Recuperar y actualizar las publicaciones almacenadas.
  async cargarPublicaciones(): Promise<void> {

    const publicacionesGuardadas =
      await this.publicaciones.obtenerPublicaciones();

    this.ngZone.run(() => {

      this.listaPublicaciones = [...publicacionesGuardadas];

      this.cdr.detectChanges();

    });

  }

  // Navegar al formulario de nueva publicación.
  nuevaPublicacion(): void {

    this.router.navigateByUrl('/nueva-publicacion');

  }

  // Mostrar el modal de confirmación de eliminación.
  async confirmarEliminacion(id: number): Promise<void> {

    const modal = await this.modalController.create({
      component: ConfirmarEliminacionComponent
    });

    await modal.present();

    const resultado = await modal.onDidDismiss();

    if (
      resultado.role === 'confirmar' &&
      resultado.data === true
    ) {

      await this.publicaciones.eliminarPublicacion(id);

      await this.cargarPublicaciones();

    }

  }

}