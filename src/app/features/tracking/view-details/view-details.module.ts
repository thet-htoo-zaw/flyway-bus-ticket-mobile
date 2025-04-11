import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ViewDetailsPageRoutingModule } from './view-details-routing.module';

import { ViewDetailsPage } from './view-details.page';
import { HeaderComponent } from "../../../shared/components/header/header.component";
import { SharedModule } from 'src/app/shared/shared.module';
import { PopoverComponent } from 'src/app/shared/components/popover/popover.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ViewDetailsPageRoutingModule,
    HeaderComponent,
    SharedModule,
    PopoverComponent
],
  declarations: [ViewDetailsPage]
})
export class ViewDetailsPageModule {}
