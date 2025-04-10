import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';
import { firstValueFrom } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss'],
  standalone: false
})
export class ChangePasswordComponent implements OnInit {
  passwordForm: FormGroup;
  showOld: boolean = false;
  showNew: boolean = false;
  showConfirm: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private toastCtrl: ToastController,
    private router: Router,
    private translate: TranslateService
  ) {
    this.passwordForm = this.fb.group({
      oldPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    });
  }

  ngOnInit(): void {}

  async onSubmit() {
    if (this.passwordForm.invalid) {
      const message = await firstValueFrom(this.translate.get('CHANGE_PASSWORD.FILL_REQUIRED'));
      await this.showToast(message);
      return;
    }
    
    const { oldPassword, newPassword, confirmPassword } = this.passwordForm.value;
    if (newPassword !== confirmPassword) {
      const message = await firstValueFrom(this.translate.get('CHANGE_PASSWORD.PASSWORD_MISMATCH'));
      await this.showToast(message);
      return;
    }

    this.authService.changePassword(oldPassword, newPassword).subscribe({
      next: async () => {
        const message = await firstValueFrom(this.translate.get('CHANGE_PASSWORD.UPDATED_SUCCESS'));
        await this.showToast(message, 'success');
        this.passwordForm.reset();
        this.router.navigate(['/tabs/profile']);
      },
      error: async (err) => {
        const message = await firstValueFrom(
          this.translate.get(err.error?.message || 'CHANGE_PASSWORD.UPDATE_FAILED')
        );
        await this.showToast(message, 'danger');
      }
    });
  }



  async showToast(message: string, color: string = 'primary') {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2000,
      position: 'top',
      color
    });
    toast.present();
  }

  toggleOld(): void {
    this.showOld = !this.showOld;
  }

  toggleNew(): void {
    this.showNew = !this.showNew;
  }

  toggleConfirm(): void {
    this.showConfirm = !this.showConfirm;
  }
}
