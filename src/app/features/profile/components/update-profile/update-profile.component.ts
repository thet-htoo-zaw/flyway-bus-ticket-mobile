import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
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
    private router: Router
  ) {
    console.log("This is Reactive user:",this.authService.user$);
    console.log("This is Get Current User : ",this.authService.getCurrentUser()?.name);
    console.log("This is refresh User : ", this.authService.refreshUser());
  }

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
    
    const updatedFields: Partial<User> = {
      name: this.profileForm.value.name,
      gender: this.profileForm.value.gender,
      phone: this.profileForm.value.phone,
      email: this.profileForm.value.email,
      nationality: this.profileForm.value.nationality,
    };

    const payload = { id: this.user?.id || 0, ...updatedFields };

    this.userService.updateUser(payload).subscribe({
      next: (user) => {
        this.successMessage = 'Your profile has been updated successfully!';
        this.errorMessage = '';
        this.editEnabled = false;
        Object.keys(this.profileForm.controls).forEach(controlName => {
          this.profileForm.get(controlName)?.disable();
        });
        this.authService.refreshUser().subscribe();
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Profile update failed. Please try again.';
        console.error('Error updating user:', err);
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