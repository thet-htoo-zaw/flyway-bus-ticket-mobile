import { Component, OnInit } from '@angular/core';
import { LanguageService } from 'src/app/core/services/language.service';
import { IonButton, IonButtons, IonHeader } from "@ionic/angular/standalone";
import { IonicModule, MenuController } from '@ionic/angular';
import { TranslateModule } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    TranslateModule,
    CommonModule
  ]
})
export class HeaderComponent  {

  selectedLanguage:string = 'en';

  constructor(private languageService: LanguageService,private _router:Router) {}

  changeLanguage(lang: string): void {
    this.languageService.setLanguage(lang);
    this.selectedLanguage = lang;
  }

  callNow(){
    window.open('tel:09751939730','_system');
  }
  
  openMenu(){
    this._router.navigate(['/menu'])
  }

  tripList(){
    this._router.navigate(['/tabs/tracking/trip-list'])
  }


}
