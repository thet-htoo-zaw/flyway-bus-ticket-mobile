import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { AuthService } from 'src/app/core/services/auth.service';
import { User } from 'src/app/core/models/user.models';
import { UserService } from 'src/app/core/services/user.service';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {
  loginForm!: FormGroup;
  errorMessage: string = '';
  loginMethod: 'email' | 'phone' = 'email';
  hidePassword: boolean = true;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private userService: UserService,
    private navCtrl: NavController
  ) { }

  ngOnInit(): void {
    this.initLoginForm();
    this.updateFormValidators();
  }

  initLoginForm(): void {
    this.loginForm = this.fb.group({
      identifier: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  updateFormValidators(): void {
    const identifierControl = this.loginForm.get('identifier');
    identifierControl?.clearValidators();

    if (this.loginMethod === 'email') {
      identifierControl?.setValidators([Validators.required, Validators.email]);
    } else {
      identifierControl?.setValidators([
        Validators.required,
        Validators.pattern(/^[0-9]+$/),
        Validators.minLength(10),
        Validators.maxLength(15)
      ]);
    }
    identifierControl?.updateValueAndValidity();
  }

  onSegmentChanged(event: any): void {
    this.loginMethod = event.detail.value;
    this.errorMessage = '';
    this.updateFormValidators();
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.errorMessage = 'Please enter valid credentials.';
      this.loginForm.markAllAsTouched();
      return;
    }

    const { identifier, password } = this.loginForm.value;

    if (this.loginMethod === 'email') {
      const credentials = { email: identifier, password };
      this.authService.login(credentials).subscribe({
        next: () => {
          document.activeElement instanceof HTMLElement && document.activeElement.blur();
          this.router.navigate(['/tabs/profile']);
        },
        error: err => {
          this.errorMessage = err.error?.message || 'Login failed. Please try again.';
          this.loginForm.get('password')?.reset();
        }
      });
    } else {
      this.userService.findUserByPhone(identifier).pipe(
        switchMap((user: User | undefined) => {
          if (!user || !user.email) {
            this.errorMessage = 'User not found. Please register first.';
            this.loginForm.get('password')?.reset();
            return of(null);
          }
          return this.authService.login({ email: user.email, password });
        })
      ).subscribe({
        next: (res) => {
          if (res) {
            this.errorFix();
            this.router.navigate(['/tabs/profile']);
          }
        },
        error: err => {
          this.errorMessage = err.error?.message || 'Login failed. Please try again.';
          this.loginForm.get('password')?.reset();
        }
      });
    }
  }

  closeButton(): void{
    this.navCtrl.back();
  }
  errorFix(){
    if(document.activeElement instanceof HTMLElement){
      document.activeElement.blur();
    }
  }
}
