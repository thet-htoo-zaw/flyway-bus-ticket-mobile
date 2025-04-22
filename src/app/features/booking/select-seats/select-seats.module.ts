import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SelectSeatsPageRoutingModule } from './select-seats-routing.module';

import { SelectSeatsPage } from './select-seats.page';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SelectSeatsPageRoutingModule,
    SharedModule
  ],
  declarations: [SelectSeatsPage],
  exports: [SelectSeatsPage]
})
export class SelectSeatsPageModule {}
