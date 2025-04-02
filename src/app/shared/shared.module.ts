import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { IonicModule } from '@ionic/angular';
import { HeaderComponent } from './components/header/header.component';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    TranslateModule,
    IonicModule,
    HeaderComponent
  ],
  exports: [
    TranslateModule,
    IonicModule,
    HeaderComponent
  ]
})
export class SharedModule { }
