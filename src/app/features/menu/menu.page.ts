import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { InAppBrowser } from '@awesome-cordova-plugins/in-app-browser/ngx';
import { MenuController, NavController } from '@ionic/angular';
import { MenuNavigatorService } from 'src/app/core/services/menu-navigator.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  standalone: false
})
export class MenuPage implements OnInit {
  originRoute: string = '/tabs/profile';

  constructor(
    private iab: InAppBrowser,
    private _router: Router,
    private _route: ActivatedRoute
  ) { }

  ngOnInit() {
    this._route.queryParams.subscribe(params => {
      if (params['from']) {
        this.originRoute = params['from'];
      }
    });
  }

  goToCareers() {
    this.iab.create('https://blue-stone.net/', '_system');
  }

  goBack() {
    this._router.navigate([this.originRoute]);
  }

}
