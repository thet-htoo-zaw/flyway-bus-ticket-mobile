import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TabsPage } from './tabs.page';
import { BookingPage } from '../booking/booking.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path : '',
        redirectTo : 'booking',
        pathMatch : 'full'
      },
      {
        path: 'booking',
        loadChildren: () => import('../booking/booking.module').then(m => m.BookingPageModule)
      },
      {
        path: 'tracking',
        loadChildren: () => import('../tracking/tracking.module').then(m => m.TrackingPageModule)
      },
      {
        path: 'profile',
        loadChildren: () => import('../profile/profile.module').then(m => m.ProfilePageModule)
      },
      { path: '', redirectTo: 'booking', pathMatch: 'full' },
    ]
  },
  { path: '**', redirectTo: '/tabs/booking', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TabsPageRoutingModule {}
