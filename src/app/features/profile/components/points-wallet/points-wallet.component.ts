import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserPoints } from 'src/app/core/models/user-points.models';
import { AuthService } from 'src/app/core/services/auth.service';
import { PointService } from 'src/app/core/services/point.service';
import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-points-wallet',
  templateUrl: './points-wallet.component.html',
  styleUrls: ['./points-wallet.component.scss'],
  imports: [SharedModule, CommonModule]
})
export class PointsWalletComponent implements OnInit {

  userPoints?: UserPoints;
  currentUserId: number | undefined = 0;

  constructor(
    private _pointService: PointService,
    private _router: Router,
    private _authService: AuthService
  ) {
    this.currentUserId = this._authService.getCurrentUser()?.id;
  }

  ngOnInit() {
    if (this.currentUserId) {
      this.loadUserPoints();
    }
  }

  loadUserPoints() {
    this._pointService.getUserPoints(this.currentUserId!).subscribe(points => {
      this.userPoints = points || { user_id: this.currentUserId!, total_points: 0, redeemed_points: 0 };
    })
  }

  openPointHistory() {
    this._router.navigate(['/tabs/profile/point-history']);
  }

  goToCouponPage() {
    this._router.navigate(['/tabs/profile/coupon'])
  }

}
