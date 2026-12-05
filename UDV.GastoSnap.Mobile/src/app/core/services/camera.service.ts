import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

export interface CapturedPhoto {
  dataUrl: string;
  blob: Blob;
  contentType: string;
  fileName: string;
}

@Injectable({ providedIn: 'root' })
export class CameraService {
  async capture(): Promise<CapturedPhoto> {
    const photo = await Camera.getPhoto({
      quality: 60,
      width: 1024,
      correctOrientation: true,
      resultType: CameraResultType.DataUrl,
      source: CameraSource.Camera,
      promptLabelHeader: 'Recibo',
    });

    const dataUrl = photo.dataUrl as string;
    const format = photo.format || 'jpeg';
    const contentType = format === 'jpg' ? 'image/jpeg' : `image/${format}`;

    const blob = this.dataUrlToBlob(dataUrl, contentType);

    return { dataUrl, blob, contentType, fileName: `receipt.${format}` };
  }

  private dataUrlToBlob(dataUrl: string, contentType: string): Blob {
    const base64 = dataUrl.substring(dataUrl.indexOf(',') + 1);
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new Blob([bytes], { type: contentType });
  }
}
