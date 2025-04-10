import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ProfilePage } from './profile.page';
import { TripListComponent } from './components/trip-list/trip-list.component';

const routes: Routes = [
  {
    path: '',
    component: ProfilePage
  },
  {
    path: 'trip-list',
    component:TripListComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProfilePageRoutingModule {}
