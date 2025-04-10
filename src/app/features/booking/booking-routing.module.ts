import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BookingPage } from './booking.page';
import { PaymentDoneComponent } from './checkout/payment-done/payment-done.component';
import { PaymentSuccessfulComponent } from './checkout/payment-done/payment-successful/payment-successful.component';
import { PaymentFailedComponent } from './checkout/payment-done/payment-failed/payment-failed.component';

const routes: Routes = [
  {
    path: '',
    component: BookingPage,
  },
  {
    path: 'search-result',
    loadChildren: () => import('./search-result/search-result.module').then( m => m.SearchResultPageModule)
  },
  {
    path: 'book-ticket',
    loadChildren: () => import('./payment/payment.module').then( m => m.PaymentPageModule)
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BookingPageRoutingModule { }
