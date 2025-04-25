import { Component, OnDestroy, OnInit } from '@angular/core';
import { LanguageService } from 'src/app/core/services/language.service';
import { IonButton, IonButtons, IonHeader } from "@ionic/angular/standalone";
import { IonicModule, MenuController } from '@ionic/angular';
import { TranslateModule } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MenuNavigatorService } from 'src/app/core/services/menu-navigator.service';
import { Subscription } from 'rxjs';
import { TranslateService, LangChangeEvent } from '@ngx-translate/core';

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
export class HeaderComponent implements OnInit, OnDestroy {

  selectedLanguage!: string;
  private langeChangeSub!: Subscription;

  constructor(
    private languageService: LanguageService,
    private _router: Router,
    private menuCrol: MenuController,
    private _menunavService: MenuNavigatorService,
    private _translate: TranslateService
  ) { }

  ngOnInit(): void {
    this.selectedLanguage = this.languageService.getLanguage();

    this.langeChangeSub = this._translate.onLangChange.subscribe(
      (event: LangChangeEvent) => {
        this.selectedLanguage = event.lang;
      }
    )
  }

  changeLanguage(lang: string): void {
    this.languageService.setLanguage(lang);
    this.selectedLanguage = lang;
  }

  callNow() {
    window.open('tel:09751939730', '_system');
  }

  openMenu() {
    this._router.navigate(['/menu'], {
      queryParams: { from: this._router.url }
    });
  }

  notifications() {
    this._router.navigate(['/menu/notifications'])
  }

  ngOnDestroy(): void {
    if (this.langeChangeSub) {
      this.langeChangeSub.unsubscribe();
    }
  }

}
