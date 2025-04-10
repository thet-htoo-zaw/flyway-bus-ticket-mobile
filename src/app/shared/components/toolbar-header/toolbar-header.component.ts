import { CommonModule } from '@angular/common';
import { Component, Input, input, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-toolbar-header',
  templateUrl: './toolbar-header.component.html',
  styleUrls: ['./toolbar-header.component.scss'],
  standalone: true,
  imports: [
    IonicModule,
    TranslateModule,
    CommonModule
  ]
})
export class ToolbarHeaderComponent  implements OnInit {

  // heading = input<string>('');
  @Input() heading: string = '';

  constructor() { }

  ngOnInit() {}

  callNow(){
    window.open('tel:09751939730','_system');
  }

}
