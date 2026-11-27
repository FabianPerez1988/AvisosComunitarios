import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Publicacion } from '../modelos/publicacion';

@Injectable({
  providedIn: 'root'
})
export class Publicaciones {

  private readonly clave = 'publicaciones';

  // Recuperar las publicaciones almacenadas.
  async obtenerPublicaciones(): Promise<Publicacion[]> {

    const resultado = await Preferences.get({
      key: this.clave
    });

    return resultado.value
      ? JSON.parse(resultado.value)
      : [];

  }

  // Guardar una nueva publicación.
  async agregarPublicacion(
    publicacion: Publicacion
  ): Promise<void> {

    const publicaciones = await this.obtenerPublicaciones();

    publicaciones.unshift(publicacion);

    await this.guardarPublicaciones(publicaciones);

  }

  // Eliminar una publicación mediante su identificador.
  async eliminarPublicacion(id: number): Promise<void> {

    const publicaciones = await this.obtenerPublicaciones();

    const publicacionesActualizadas = publicaciones.filter(
      publicacion => publicacion.id !== id
    );

    await this.guardarPublicaciones(publicacionesActualizadas);

  }

  // Almacenar las publicaciones mediante Preferences.
  private async guardarPublicaciones(
    publicaciones: Publicacion[]
  ): Promise<void> {

    await Preferences.set({
      key: this.clave,
      value: JSON.stringify(publicaciones)
    });

  }

}
