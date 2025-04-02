import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { LanguageService } from './core/services/language.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor(private languageService: LanguageService) {
    const defaultLang = this.languageService.getLanguage();
    this.languageService.setLanguage(defaultLang);
  }
}
