import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {

  constructor(private translate: TranslateService) { }

  setLanguage(lang: string): void {
    this.translate.use(lang);
    localStorage.setItem('language', lang);

  }

  getLanguage(): string {
    return localStorage.getItem('language') || 'en';
  }

  initlanguage(): void {
    const lang = this.getLanguage();
    this.translate.use(lang);
  }
}
