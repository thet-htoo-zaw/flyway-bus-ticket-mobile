import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PaymentPageRoutingModule } from './payment-routing.module';

import { PaymentPage } from './payment.page';
import { BusStepperComponent } from '../bus-stepper/bus-stepper.component';
import { SelectSeatsPageModule } from '../select-seats/select-seats.module';
import { EnterInfoPageModule } from '../enter-info/enter-info.module';
import { CheckoutPageModule } from '../checkout/checkout.module';
import { HeaderComponent } from "../../../shared/components/header/header.component";
import { SharedModule } from 'src/app/shared/shared.module';
import { InAppBrowser } from '@awesome-cordova-plugins/in-app-browser/ngx';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PaymentPageRoutingModule,
    SelectSeatsPageModule,
    EnterInfoPageModule,
    CheckoutPageModule,
    HeaderComponent,
    SharedModule
],
  declarations: [PaymentPage, BusStepperComponent],
  exports: [PaymentPage],
  providers: [InAppBrowser]
})
export class PaymentPageModule {}
