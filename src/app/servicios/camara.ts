import { Injectable } from '@angular/core';
import { Camera } from '@capacitor/camera';

@Injectable({
  providedIn: 'root'
})
export class Camara {

  // Capturar una fotografía utilizando la cámara.
  async tomarFotografia(): Promise<string> {

    const fotografia = await Camera.takePhoto({
      quality: 60,
      targetWidth: 640,
      targetHeight: 640,
      editable: 'no',
      saveToGallery: false
    });

    // Convertir la fotografía a un formato almacenable.
    if (fotografia.webPath) {

      const respuesta = await fetch(fotografia.webPath);
      const archivo = await respuesta.blob();

      return new Promise<string>((resolve, reject) => {

        const lector = new FileReader();

        lector.onloadend = () => {
          resolve(lector.result as string);
        };

        lector.onerror = () => {
          reject(lector.error);
        };

        lector.readAsDataURL(archivo);

      });

    }

    return '';

  }

}
