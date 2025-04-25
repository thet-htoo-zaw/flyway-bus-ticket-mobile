import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

import { AuthService } from 'src/app/core/services/auth.service';
import { UserService } from 'src/app/core/services/user.service';
import { User } from 'src/app/core/models/user.models';

@Component({
  selector: 'app-update-profile',
  templateUrl: './update-profile.component.html',
  styleUrls: ['./update-profile.component.scss'],
  standalone: false
})
export class UpdateProfileComponent implements OnInit, OnDestroy {
  profileForm!: FormGroup;
  successMessage = '';
  errorMessage = '';
  editEnabled = false;
  user: User | null = null;
  countries = ['Myanmar', 'United States', 'Thailand', 'Malaysia', 'Other'];

  private sub = new Subscription();

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();

    // 1) Subscribe to the AuthService user$ observable
    this.sub.add(
      this.authService.user$.subscribe(user => {
        if (user) {
          this.user = user;
          this.patchForm(user);
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  private initForm(): void {
    this.profileForm = this.fb.group({
      name:    [{ value: '', disabled: true }, Validators.required],
      gender:  [{ value: 'male', disabled: true }, Validators.required],
      phone:   [{ value: '', disabled: true }, [
                  Validators.required,
                  Validators.pattern('^[0-9]+$')
                ]],
      email:   [{ value: '', disabled: true }, [
                  Validators.required,
                  Validators.email
                ]],
      nationality: [{ value: '', disabled: true }]
    });
  }

  private patchForm(user: User): void {
    this.profileForm.patchValue({
      name:        user.name,
      gender:      user.gender || 'male',
      phone:       user.phone,
      email:       user.email,
      nationality: user.nationality || ''
    });
  }

  onEdit(): void {
    this.editEnabled = true;
    Object.keys(this.profileForm.controls).forEach(key => {
      this.profileForm.get(key)?.enable();
    });
  }

  onUpdateProfile(): void {
    if (this.profileForm.invalid || !this.user) {
      this.profileForm.markAllAsTouched();
      this.errorMessage = 'Please correct errors and try again.';
      return;
    }

    const updated: Partial<User> & { id: number } = {
      id: this.user.id,
      ...this.profileForm.value
    };

    this.userService.updateUser(updated).subscribe({
      next: (u) => {
        // 2) Update local user & form
        this.user = u;
        this.patchForm(u);

        this.successMessage = 'Your profile has been updated successfully!';
        this.errorMessage = '';
        this.toggleEdit(false);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Profile update failed. Please try again.';
        console.error('Error updating user:', err);
      }
    });
  }

  onClose(): void {
    this.toggleEdit(false);
    if (this.user) {
      this.patchForm(this.user);
    }
  }

  private toggleEdit(enable: boolean): void {
    this.editEnabled = enable;
    Object.keys(this.profileForm.controls).forEach(key => {
      const ctrl = this.profileForm.get(key)!;
      enable ? ctrl.enable() : ctrl.disable();
    });
  }

  changePassword(): void {
    document.activeElement instanceof HTMLElement && document.activeElement.blur();
    this.router.navigate(['/tabs/profile/change-password']);
  }

  logout(): void {
    this.authService.logout();
    document.activeElement instanceof HTMLElement && document.activeElement.blur();
    this.router.navigate(['/auth/login']);
  }
}
