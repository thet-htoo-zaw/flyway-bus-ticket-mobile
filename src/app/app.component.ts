import { AuthService } from 'src/app/core/services/auth.service';
import { Component } from '@angular/core';
import { LanguageService } from './core/services/language.service';
import { register } from 'swiper/element/bundle';
import { Platform } from '@ionic/angular';
import { StatusBar, Style } from '@capacitor/status-bar';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { SplashScreen } from '@capacitor/splash-screen';

register();
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor(
    private languageService: LanguageService, 
    private platform: Platform, 
    private router: Router,
    private authService:AuthService
  ) {
    
    this.loadSplash();

    this.platform.ready().then(()=> {
      this.authService.initializeFromToken();
    })

    this.languageService.initlanguage();
    const defaultLang = this.languageService.getLanguage();
    this.languageService.setLanguage(defaultLang);
    
    StatusBar.setOverlaysWebView({ overlay: false });
    
    this.loadSplash();

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {

        //add routes where you want to hide ion tab
        const fullScreenRoutes = [
          '/tabs/booking/book-ticket/payment-done',
          '/tabs/booking/book-ticket/payment-failed',
          '/tabs/booking/book-ticket/payment-successful',
          '/tabs/booking/book-ticket/show-receipt'
        ];

        const body = document.body;
        if (fullScreenRoutes.includes(event.urlAfterRedirects)) {
          body.classList.add('tabs-hidden');
        } else {
          body.classList.remove('tabs-hidden');
        }
      });

  }

  async setStatusBar() {
    try {
      await StatusBar.setOverlaysWebView({ overlay: false });
      await StatusBar.setStyle({ style: Style.Dark });
      await StatusBar.setBackgroundColor({ color: '#1e1e1e' });
      console.log("Status bar set successfully");
    } catch (e) {
      console.error(e);
    }

  }


  async loadSplash() {
    try {
      StatusBar.setBackgroundColor({ color: '#00b3ff' }); 
  
      await SplashScreen.show({
        showDuration: 2000,
        autoHide: true,
        fadeOutDuration: 500
      });
  
      
    } catch (err) {

    }
    finally {
      StatusBar.setBackgroundColor({ color: '#ffffff' });
    }
  }
  

}
