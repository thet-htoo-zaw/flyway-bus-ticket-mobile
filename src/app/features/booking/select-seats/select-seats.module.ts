import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SelectSeatsPageRoutingModule } from './select-seats-routing.module';

import { SelectSeatsPage } from './select-seats.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SelectSeatsPageRoutingModule
  ],
  declarations: [SelectSeatsPage],
  exports: [SelectSeatsPage]
})
export class SelectSeatsPageModule {}
