import { Component, OnInit } from '@angular/core';
import { InAppBrowser } from '@awesome-cordova-plugins/in-app-browser/ngx';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  standalone: false
})
export class MenuPage implements OnInit {

  constructor(
    private iab: InAppBrowser,
    private navCtrl : NavController
  ) { }

  ngOnInit() {
  }

  goToCareers() {
    this.iab.create('https://blue-stone.net/','_system');
  }

  goBack(){
    this.navCtrl.back();
  }

}
