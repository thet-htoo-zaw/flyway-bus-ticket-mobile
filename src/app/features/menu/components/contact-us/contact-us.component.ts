import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { EmailComposer, EmailComposerOptions } from '@awesome-cordova-plugins/email-composer/ngx';
import { LaunchNavigator } from '@awesome-cordova-plugins/launch-navigator/ngx';
import { ToastService } from 'src/app/core/services/toast.service';
import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.scss'],
  imports: [SharedModule, CommonModule]
})
export class ContactUsComponent implements OnInit {

  constructor(
    private _emailComposer: EmailComposer,
    private _toastService: ToastService,
    private _launchNavigator: LaunchNavigator
  ) { }

  ngOnInit() { }

  callNow() {
    window.open('tel:09751939730', '_system');
  }

  async sendEmail() {
    const email: EmailComposerOptions = {
      to: 'aungkokonaing118@gmail.com',
      subject: '',
      body: '',
      isHtml: false
    };

    try {
      const isAvailable = await this._emailComposer.isAvailable();

      if (isAvailable) {
        this._emailComposer.open(email);
        this._toastService.success('Email composer opened. You can now send your message.');
        setTimeout(() => {
          this._toastService.success('Thank you for contacting us!');
        }, 3000)
      } else {
        this._toastService.error('No email app found. Trying fallback...');
        this.openMailtoFallback(email);
      }
    } catch (error) {
      console.error('Email Composer error:', error);
      this.openMailtoFallback(email);
    }
  }

  private openMailtoFallback(email: EmailComposerOptions) {
    const mailtoLink = `mailto:${email.to}?subject=${encodeURIComponent(email.subject || '')}&body=${encodeURIComponent(email.body || '')}`;
    window.location.href = mailtoLink;

    this._toastService.success('Redirecting to email app...');
  }

  openMap() {
    const latitude = 16.7998412;
    const longitude = 96.1302460;
    this._launchNavigator.navigate([latitude, longitude], {
      app: this._launchNavigator.APP.GOOGLE_MAPS,
      transportMode: 'driving'
    }).then(() => {
      this._toastService.success('Launching Google Maps...');
    }).catch(error => {
      console.error('Navigation Error:', error);
      this._toastService.error('Could not launch map. Please try again.');
    });
  }

}
