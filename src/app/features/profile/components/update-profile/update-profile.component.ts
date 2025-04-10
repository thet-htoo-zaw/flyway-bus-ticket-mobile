import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NavController } from '@ionic/angular';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';
import { UserService } from 'src/app/core/services/user.service';
import { User } from 'src/app/core/models/user.models';

@Component({
  selector: 'app-update-profile',
  templateUrl: './update-profile.component.html',
  styleUrls: ['./update-profile.component.scss'],
  standalone: false
})
export class UpdateProfileComponent implements OnInit {
  profileForm !: FormGroup;
  successMessage: string = '';
  errorMessage: string = '';
  editEnabled: boolean = false;
  user: User | null = null;
  countries: string[] = ['Myanmar', 'United States', 'Thailand', 'Malaysia', 'Other'];

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private userService: UserService,
    private navCtrl: NavController,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.profileForm = this.fb.group({
      name: [{ value: '', disabled: true }, Validators.required],
      gender: [{ value: 'male', disabled: true }, Validators.required],
      phone: [{ value: '', disabled: true }, [Validators.required, Validators.pattern('^[0-9]+$')]],
      email: [{ value: '', disabled: true }, [Validators.required, Validators.email]],
      nationality: [{ value: '', disabled: true }]
    });
    this.loadProfileData();
  }

  loadProfileData(): void {
    this.user = this.authService.getCurrentUser();
    console.log("User from authService getCurrent User : ", this.user);
    console.log("User Password", this.user?.password);
    if (this.user) {
      this.profileForm.patchValue({
        name: this.user.name,
        gender: this.user.gender || 'male',
        phone: this.user.phone,
        email: this.user.email,
        nationality: this.user.nationality || ''
      });
    }
  }

  onEdit(): void {
    this.editEnabled = true;
    Object.keys(this.profileForm.controls).forEach(controlName => {
      this.profileForm.get(controlName)?.enable();
    });
  }

  onUpdateProfile(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      this.errorMessage = 'Please correct errors and try again.';
      return;
    }
    const updatedUser: User = {
      ...this.user,
      id: this.user?.id || 0,
      name: this.profileForm.value.name,
      gender: this.profileForm.value.gender,
      phone: this.profileForm.value.phone,
      email: this.profileForm.value.email,
      nationality: this.profileForm.value.nationality
    };

    this.userService.updateUser(updatedUser).subscribe({
      next: (user) => {
        this.successMessage = 'Your profile has been updated successfully!';
        this.errorMessage = '';
        this.editEnabled = false;
        Object.keys(this.profileForm.controls).forEach(controlName => {
          this.profileForm.get(controlName)?.disable();
        });
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Profile update failed. Please try again.';
      }
    });
  }

  onClose(): void {
    this.editEnabled = false;
    Object.keys(this.profileForm.controls).forEach(controlName => {
      this.profileForm.get(controlName)?.disable();
    });
    this.loadProfileData();
  }

  changePassword(): void {
    this.errorFix();
    this.router.navigate(['/tabs/profile/change-password']);
  }

  logout(): void {
    this.authService.logout();
    this.errorFix();
    this.router.navigate(['/auth/login']);
  }

  errorFix(){
    if(document.activeElement instanceof HTMLElement){
      document.activeElement.blur();
    }
  }
}
