import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MenuPage } from './menu.page';
import { AboutUsComponent } from './components/about-us/about-us.component';
import { FaqComponent } from './components/faq/faq.component';
import { FeedbackComponent } from './components/feedback/feedback.component';
import { ContactUsComponent } from './components/contact-us/contact-us.component';
import { PrivacyPolicyComponent } from './components/privacy-policy/privacy-policy.component';
import { OnlineRefundComponent } from './components/online-refund/online-refund.component';
import { TermsConditionsComponent } from './components/terms-conditions/terms-conditions.component';
import { NotificationsComponent } from './components/notifications/notifications.component';

const routes: Routes = [
  {
    path: '',
    component: MenuPage
  },
  {
    path: 'aboutus',
    component: AboutUsComponent
  },
  {
    path: 'faq',
    component: FaqComponent
  },
  {
    path: 'feedback',
    component: FeedbackComponent
  },
  {
    path: 'contact-us',
    component: ContactUsComponent
  },
  {
    path:'privacy-policy',
    component: PrivacyPolicyComponent
  },
  {
    path:'online-refund',
    component:OnlineRefundComponent
  },
  {
    path:'terms-conditions',
    component:TermsConditionsComponent
  },
  {
    path:'notifications',
    component:NotificationsComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MenuPageRoutingModule { }
