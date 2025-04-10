import { Injectable } from '@angular/core';
import { ToastController } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class ToastService {

  constructor(private _toastController: ToastController) {}

  async success(message: string, duration: number = 2000) {
    const toast = await this._toastController.create({
      message,
      duration,
      color: 'success',
      position: 'bottom',
    });
    toast.present();
  }

  async error(message: string, duration: number = 2000) {
    const toast = await this._toastController.create({
      message,
      duration,
      color: 'danger',
      position: 'bottom',
    });
    toast.present();
  }
}
