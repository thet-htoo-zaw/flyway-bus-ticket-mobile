import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { LanguageService } from './core/services/language.service';
import { register } from 'swiper/element/bundle';
import { Platform } from '@ionic/angular';
import { StatusBar, Style } from '@capacitor/status-bar';


register();


@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor(private languageService: LanguageService, private platForm: Platform) {
    const defaultLang = this.languageService.getLanguage();
    this.languageService.setLanguage(defaultLang);
    this.platForm.ready().then(() => {
      this.setStatusBar();
    });
  }

  async setStatusBar() {
    try {
      await StatusBar.setOverlaysWebView({ overlay: false });
      await StatusBar.setStyle({ style: Style.Dark });
      await StatusBar.setBackgroundColor({ color: '#1e1e1e' });
      console.log("Status bar set successfully");
    }catch (e) {
      console.error(e);
    }
    
  }
}
