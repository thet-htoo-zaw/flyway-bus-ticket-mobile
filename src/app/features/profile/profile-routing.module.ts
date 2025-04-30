import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ProfilePage } from './profile.page';
import { AuthGuard } from 'src/app/core/guards/auth.guard';
import { UpdateProfileComponent } from './components/update-profile/update-profile.component';
import { ChangePasswordComponent } from './components/change-password/change-password.component';
import { TripListComponent } from './components/trip-list/trip-list.component';
import { ComingSoonComponent } from './components/coming-soon/coming-soon.component';
import { TrackingPage } from '../tracking/tracking.page';
import { PointsWalletComponent } from './components/points-wallet/points-wallet.component';
import { PointsHistoryComponent } from './components/points-history/points-history.component';
import { CouponComponent } from './components/coupon/coupon.component';
import { CouponHistoryComponent } from './components/coupon-history/coupon-history.component';

const routes: Routes = [
  {
    path: '',
    component: ProfilePage,
  },
  {
    path: 'update',
    component: UpdateProfileComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'change-password',
    component: ChangePasswordComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'trip-list',
    component: TripListComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'coming-soon',
    component: ComingSoonComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'points-wallet',
    component: PointsWalletComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'point-history',
    component: PointsHistoryComponent,
    canActivate: [AuthGuard]
  },
  {
    path:'coupon',
    component:CouponComponent,
    canActivate:[AuthGuard]
  },
  {
    path:'coupon-history',
    component:CouponHistoryComponent,
    canActivate:[AuthGuard]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProfilePageRoutingModule { }
