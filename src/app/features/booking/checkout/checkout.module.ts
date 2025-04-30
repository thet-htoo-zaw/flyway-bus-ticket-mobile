import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CheckoutPageRoutingModule } from './checkout-routing.module';

import { CheckoutPage } from './checkout.page';
import { S } from '@angular/core/weak_ref.d-Bp6cSy-X';
import { SharedModule } from 'src/app/shared/shared.module';
import { InputModalityDetector } from '@angular/cdk/a11y';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CheckoutPageRoutingModule,
    SharedModule
  ],
  declarations: [CheckoutPage],
  exports: [CheckoutPage]
})
export class CheckoutPageModule {}
