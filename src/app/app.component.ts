import { Component } from '@angular/core';
import { LanguageService } from './core/services/language.service';
import {StatusBar} from '@capacitor/status-bar';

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
    StatusBar.setOverlaysWebView({ overlay: false });
    StatusBar.setBackgroundColor({ color: '#ffffff' });
  }
  
}
