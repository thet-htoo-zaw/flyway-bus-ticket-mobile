import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';
import { TranslateModule } from '@ngx-translate/core';
import { EnterInfoPageRoutingModule } from './enter-info-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { EnterInfoPage } from './enter-info.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EnterInfoPageRoutingModule,
    TranslateModule,
    ReactiveFormsModule
  ],
  declarations: [EnterInfoPage],
  exports: [EnterInfoPage]
})
export class EnterInfoPageModule {}
