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
  profileForm!: FormGroup;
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
    // Create the form with controls disabled initially.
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
    // Use AuthService.getCurrentUser() to retrieve a basic user,
    // then call UserService.getUserById() to fetch the full record (including the hashed password)
    const currentUser = this.authService.getCurrentUser();
    if (currentUser && currentUser.id) {
      this.userService.getUserById(currentUser.id).subscribe({
        next: (fullUser: User | null) => {
          if (fullUser) {
            this.user = fullUser;
            this.profileForm.patchValue({
              name: fullUser.name,
              gender: fullUser.gender || 'male',
              phone: fullUser.phone,
              email: fullUser.email,
              nationality: fullUser.nationality || ''
            });
          } else {
            // Fallback if not found
            this.user = currentUser;
            this.profileForm.patchValue({
              name: currentUser.name,
              gender: currentUser.gender || 'male',
              phone: currentUser.phone,
              email: currentUser.email,
              nationality: currentUser.nationality || ''
            });
          }
        },
        error: (err) => {
          console.error("Error fetching full user data", err);
          this.user = currentUser;
          this.profileForm.patchValue({
            name: currentUser.name,
            gender: currentUser.gender || 'male',
            phone: currentUser.phone,
            email: currentUser.email,
            nationality: currentUser.nationality || ''
          });
        }
      });
    }
  }

  // Enable edit mode by enabling all form controls.
  onEdit(): void {
    this.editEnabled = true;
    Object.keys(this.profileForm.controls).forEach(controlName => {
      this.profileForm.get(controlName)?.enable();
    });
  }

  // Submit the updated profile, preserving the original encrypted password.
  onUpdateProfile(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      this.errorMessage = 'Please correct errors and try again.';
      return;
    }
    
    // Preserve the original password (encrypted) from the full user record.
    const preservedPassword = this.user?.password || '';
    
    const updatedUser: User = {
      id: this.user?.id || 0,
      name: this.profileForm.value.name,
      gender: this.profileForm.value.gender,
      phone: this.profileForm.value.phone,
      email: this.profileForm.value.email,
      nationality: this.profileForm.value.nationality,
      password: preservedPassword
    };

    this.userService.updateUser(updatedUser).subscribe({
      next: (user) => {
        this.successMessage = 'Your profile has been updated successfully!';
        this.errorMessage = '';
        this.editEnabled = false;
        Object.keys(this.profileForm.controls).forEach(controlName => {
          this.profileForm.get(controlName)?.disable();
        });
        // Optionally, refresh the AuthService state:
        this.authService.refreshUser().subscribe();
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Profile update failed. Please try again.';
        console.error('Error updating user:', err);
      }
    });
  }

  // Cancel editing and revert changes by reloading the profile data.
  onClose(): void {
    this.editEnabled = false;
    Object.keys(this.profileForm.controls).forEach(controlName => {
      this.profileForm.get(controlName)?.disable();
    });
    this.loadProfileData();
  }

  changePassword(): void {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    this.router.navigate(['/tabs/profile/change-password']);
  }

  logout(): void {
    this.authService.logout();
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    this.router.navigate(['/auth/login']);
  }
}
