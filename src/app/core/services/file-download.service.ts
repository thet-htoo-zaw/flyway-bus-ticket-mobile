import { ElementRef, Injectable } from '@angular/core';
import { Directory, Filesystem } from '@capacitor/filesystem';
import html2canvas from 'html2canvas';

@Injectable({
  providedIn: 'root'
})
export class FileDownloadService {

  constructor() { }

  async downloadFile(url: string, fileName: string) {
    try {
      const respone = await fetch(url);
      const blob = await respone.blob();

      const base64 = await this._blobToBase64(blob);

      const result = await Filesystem.writeFile({
        path: fileName,
        data: base64,
        directory: Directory.Documents
      });
    } catch (error) {
      console.error(error);
    }
  }

  private async _blobToBase64(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Data = (reader.result as string).split(',')[1];
        resolve(base64Data);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    })
  }

  downloadElement(element: ElementRef) {
    const elementToDownload = element.nativeElement;

    html2canvas(elementToDownload).then(async (canvas) => {
      const imageBase64 = canvas.toDataURL('image/jpeg');
      const base64Data = imageBase64.split(',')[1];
      const folderPath = 'Download/flywayPaySlip';

      await Filesystem.mkdir({
        path: folderPath,
        directory: Directory.ExternalStorage,
        recursive: true
      })

      const fileName = `${folderPath}/payslip-${new Date().getTime()}.jpeg`;

      const result = await Filesystem.writeFile({
        path: fileName,
        data: base64Data,
        directory: Directory.ExternalStorage
      })
    })
  }
}
