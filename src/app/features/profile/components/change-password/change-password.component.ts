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

  passwordForm !: FormGroup;
  showOld: boolean = false;
  showNew: boolean = false;
  showConfirm: boolean = false;
  errorMessage : string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private toastCtrl: ToastController,
    private router: Router,
    private translate: TranslateService
  ) {
    
  }

  ngOnInit(): void {
    this.initPasswordForm();
  }

  initPasswordForm(){
    this.passwordForm = this.fb.group({
      oldPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required]
    },{
      validators : this.passwordMatchValidator
    }
  );
  }

  passwordMatchValidator(form: FormGroup){
    const newPw = form.get('newPassword')?.value;
    const confirmPw = form.get('confirmPassword')?.value;

    return newPw && confirmPw && newPw !== confirmPw ? { passwordMismatch : true} : null;
  }
  async onSubmit() {

    this.errorMessage = '';

    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();

      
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
      next: async (res) => {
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

  // this.authService.changePassword(oldPwd, newPwd).subscribe({
  //   next: async ({ message }) => {
  //     // only runs on status 200
  //     const toastMsg = await firstValueFrom(this.translate.get(message));
  //     await this.showToast(toastMsg, 'success');
  //   },
  //   error: async (err: Error) => {
  //     // runs on HTTP 400/other
  //     const toastMsg = await firstValueFrom(this.translate.get(err.message));
  //     await this.showToast(toastMsg, 'danger');
  //   }
  // });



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
