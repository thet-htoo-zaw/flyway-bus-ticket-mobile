import { Component, OnInit } from '@angular/core';
import { LanguageService } from 'src/app/core/services/language.service';
import { IonButton, IonButtons, IonHeader } from "@ionic/angular/standalone";
import { IonicModule } from '@ionic/angular';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    TranslateModule
  ]
})
export class HeaderComponent {

  constructor(private languageService: LanguageService) {}

  changeLanguage(lang: string): void {
    this.languageService.setLanguage(lang);
  }

}
