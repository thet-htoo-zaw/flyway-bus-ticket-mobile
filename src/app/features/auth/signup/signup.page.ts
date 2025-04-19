import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';



@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
  standalone: false
})
export class SignupPage implements OnInit {

  signUpForm ! : FormGroup;
  hidePassword: boolean = true;
  hideConfirmPassword: boolean = true;
  errorMessage : string = '';
  successMessage : string = '';

  currentStep : number = 1;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) { }

  ngOnInit() {
    this.initSignupForm();
  }

  initSignupForm(){
    this.signUpForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\+?\d{1,15}$/)]],

      name: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required]
    });
  }

  nextStep(): void {
    if (this.currentStep === 1) {
      const nameValid = this.signUpForm.get('name')?.valid;
      const phoneValid = this.signUpForm.get('phone')?.valid;
      if (nameValid && phoneValid) {
        this.currentStep = 2;
        this.errorMessage = '';
      } else {
        this.errorMessage = 'Please provide a valid name and phone number.';
      }
    } else if (this.currentStep === 2) {
      const emailValid = this.signUpForm.get('email')?.valid;
      const passwordValid = this.signUpForm.get('password')?.valid;
      const confirmPasswordValid = this.signUpForm.get('confirmPassword')?.valid;
      if (emailValid && passwordValid && confirmPasswordValid && !this.signUpForm.errors) {
        this.onSubmit();
      } else {
        this.errorMessage = 'Please ensure email, password, and confirm password are valid and match.';
      }
    }
  }

  previousStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.errorMessage = '';
    }
  }

  onSubmit(): void {
    if (this.signUpForm.valid) {
      const { name, phone, email, password } = this.signUpForm.value;
      this.authService.register({ name, phone, email, password }).subscribe({
        next: () => {
          this.successMessage = 'Your account has been created successfully!';
          this.currentStep = 3;
          setTimeout(() => {
            this.errorFix();
            this.router.navigate(['/tabs/profile']);
          }, 3000);
        },
        error: (err) => this.errorMessage = err.error?.message || 'Signup failed'
      });
    } else {
      this.errorMessage = 'Form is invalid. Please check your inputs.';
    }
  }

  errorFix(){
    if(document.activeElement instanceof HTMLElement){
      document.activeElement.blur();
    }
  }

  togglePassword(): void {
    this.hidePassword = !this.hidePassword;
  }

  toggleConfirmPassword(): void {
    this.hideConfirmPassword = !this.hideConfirmPassword;
  }


  passwordMatchValidator(controlName: string, matchingControlName: string) : ValidatorFn{
    return(formGroup: AbstractControl): { [key : string]: any} | null => {
      const control = formGroup.get(controlName);
      const matchingControl = formGroup.get(matchingControlName);
      if(control && matchingControl && control.value !== matchingControl.value){
        return {passwordMismatch : true};
      }
      return null;
    }
  }

}
