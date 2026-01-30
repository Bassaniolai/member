import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  IonButton,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonRow,
  IonSelect,
  IonSelectOption,
  IonText,
  IonTitle,
  IonToolbar,
  ToastController,
} from '@ionic/angular/standalone';

import { Router } from '@angular/router';
import { ApiService } from '../api';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonItem,
    IonLabel,
    IonGrid,
    IonCol,
    IonRow,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonButton,
    IonText,
    CommonModule,
    ReactiveFormsModule,
  ],
})
export class RegisterPage implements OnInit {
  registerForm: FormGroup;
  departments: any[] = [];

  passwordMatchValidator(
    group: AbstractControl,
  ): { [key: string]: any } | null {
    const pass = group.get('password')?.value;
    const confirm = group.get('checkpassword')?.value;
    return pass === confirm ? null : { passwordMismatch: true };
  }

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private toastController: ToastController,
    private router: Router,
  ) {
    this.registerForm = this.fb.group(
      {
        name: ['', Validators.required],
        email: ['', Validators.required],
        password: ['', Validators.required],
        checkpassword: ['', Validators.required],
      },
      { validators: this.passwordMatchValidator },
    );
  }

  ngOnInit() {}

  selectDepartments() {}

  onRegisterSubmit() {
    if (this.registerForm.valid) {
      const registerData = this.registerForm.value;
      this.apiService
        .registerAPI(
          registerData.name,
          registerData.email,
          registerData.password,
          registerData.checkpassword,
        )
        .subscribe({
          next: (response) => {
            console.log('Registration successful', response);
            this.presentToast('Registration successful!', 'success');
            this.router.navigate(['/login']);
          },
          error: (err) => {
            console.error('Registration failed', err);
            this.presentToast(
              'Registration failed: ' + err.error.error,
              'danger',
            );
          },
        });
    }
  }

  async presentToast(message: string, color: 'success' | 'danger') {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      color,
      position: 'bottom',
      buttons: [
        {
          text: 'X',
          role: 'cancel',
        },
      ],
    });
    await toast.present();
  }
}
