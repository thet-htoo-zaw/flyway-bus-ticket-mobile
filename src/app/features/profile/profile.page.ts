import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { Observable } from 'rxjs';
import { User } from 'src/app/core/models/user.models';
import { AuthService } from 'src/app/core/services/auth.service';
import { LanguageService } from 'src/app/core/services/language.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: false
})
export class ProfilePage implements OnInit {


  user$: Observable<User | null>;

  constructor(
    private authService: AuthService,
    private router: Router,
    private toastController: ToastController,
    private _languageService: LanguageService
  ) {
    this.user$ = this.authService.user$;
    
  }

  ngOnInit() {
  }
  logout() {
    this.authService.logout();
  }
  goToSignup() {
    this.errorFix();
    this.router.navigate(['/auth/signup']);
  }

  goToLogin() {
    this.errorFix();
    this.router.navigate(['/auth/login']);
  }
  goToUpdateProfile() {
    this.errorFix();
    this.router.navigate(['/tabs/profile/update']);
  }

  goToComingSoon() {
    this.errorFix();
    this.router.navigate(['/tabs/profile/coming-soon']);
  }

  goToPoints(){
    this.errorFix();
    this.router.navigate(['/tabs/profile/points-wallet'])
  }

  errorFix() {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }
  confirmDeleteAccount() {
    if (confirm('Are your sure you want to delete your account? This action cannot be undone.')) {
      this.deleteAccount();
    }
  }

  deleteAccount() {
    const currentUser = this.authService.getCurrentUser();

    if (!currentUser?.id) {
      this.presentToast('User not found.', 'danger');
      return;
    }

    this.authService.deleteAccount(currentUser.id).subscribe({
      next: () => {
        this.presentToast('Account deleted successfully.', 'success');
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Delete account error:', err);
        this.presentToast('Failed to delete account.', 'danger');
      }
    });
  }

  async presentToast(message: string, color: 'success' | 'danger' = 'success') {
    const toast = await this.toastController.create({
      message,
      duration: 3000,
      color,
      position: 'bottom'
    });
    await toast.present();
  }

  goToTripList() {
    this.errorFix();
    this.router.navigate(['/tabs/profile/trip-list'])
  }

}
