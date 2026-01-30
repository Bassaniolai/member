import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonRow,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { LoginService } from '../login/login.service';

@Component({
  selector: 'app-aboutus',
  templateUrl: './aboutus.page.html',
  styleUrls: ['./aboutus.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonGrid,
    IonRow,
    IonCol,
    IonButton,
    IonToolbar,
    CommonModule,
    FormsModule,
  ],
})
export class AboutusPage implements OnInit {
  constructor(
    private loginService: LoginService,
    private router: Router,
  ) {}

  ngOnInit() {}

  ogout() {
    this.loginService.clearSession();
    this.router.navigate(['/login']);
  }
}
