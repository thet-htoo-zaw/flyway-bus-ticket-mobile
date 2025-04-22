import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PaymentPage } from './payment.page';
import { PaymentDoneComponent } from '../checkout/payment-done/payment-done.component';
import { PaymentSuccessfulComponent } from '../checkout/payment-done/payment-successful/payment-successful.component';
import { PaymentFailedComponent } from '../checkout/payment-done/payment-failed/payment-failed.component';
import { ShowReceiptComponent } from '../checkout/payment-done/show-receipt/show-receipt.component';

const routes: Routes = [
  {
    path: '',
    component: PaymentPage
  },
  {
    path: 'payment-done', component: PaymentDoneComponent
  },
  {
    path: 'payment-successful', component: PaymentSuccessfulComponent
  },
  {
    path: 'payment-failed', component: PaymentFailedComponent
  },
  {
    path: 'show-receipt', component: ShowReceiptComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PaymentPageRoutingModule {}
