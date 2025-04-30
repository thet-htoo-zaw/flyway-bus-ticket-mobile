import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { N } from '@angular/core/navigation_types.d-DgDrF5rp';
import { Router } from '@angular/router';
import { Coupon } from 'src/app/core/models/coupon.model';
import { RedeemedCoupons } from 'src/app/core/models/redeemed-coupons.model';
import { UserPoints } from 'src/app/core/models/user-points.models';
import { AuthService } from 'src/app/core/services/auth.service';
import { CouponService } from 'src/app/core/services/coupon.service';
import { PointService } from 'src/app/core/services/point.service';
import { RedeemedcouponService } from 'src/app/core/services/redeemedcoupon.service';
import { ToastService } from 'src/app/core/services/toast.service';
import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-coupon',
  templateUrl: './coupon.component.html',
  styleUrls: ['./coupon.component.scss'],
  imports: [SharedModule, CommonModule]
})


export class CouponComponent implements OnInit {

  coupons: Coupon[] = [];
  userPoints: UserPoints | null = null;
  userId?: number;

  constructor(
    private _couponService: CouponService,
    private _authService: AuthService,
    private _pointService: PointService,
    private _toastService: ToastService,
    private _redeemedCouponService : RedeemedcouponService,
    private _router:Router
  ) { }

  ngOnInit() {
    this.userId = this._authService.getCurrentUser()?.id;
    if (this.userId) {
      this.loadUserPoints(this.userId);
    }
    this.coupons = this._couponService.getAvailableCoupons();
  }

  loadUserPoints(userId: number) {
    this._pointService.getUserPoints(userId).subscribe({
      next: (points) => {
        if (points) {
          this.userPoints = points;
        } else {
          this._toastService.error('No points found for current user. ');
        }
      },
      error: () => {
        this._toastService.error('Failed to loaded User Points');
      }
    });
  }

  redeemCoupon(coupon: Coupon) {
    if (!this.userPoints) {
      this._toastService.error('User points not loaded.');
      return;
    }

    if (coupon.redeemed) {
      this._toastService.error('Coupon already redeemed.');
      return;
    }

    if (this.userPoints.total_points >= coupon.requiredPoints) {

      this.userPoints.total_points -= coupon.requiredPoints;

      this.userPoints.redeemed_points += coupon.requiredPoints;

      coupon.redeemed = true;

      const redeemedCoupon:RedeemedCoupons = {
        user_id:this.userPoints.user_id,
        coupon_id:coupon.id!,
        title:coupon.title,
        description:coupon.description,
        required_points:coupon.requiredPoints,
        redeemedAt:new Date().toISOString(),
        used : false
      };

      this._pointService.updatedUserPoints(this.userPoints.user_id,0,coupon.requiredPoints).then(()=>{
        
        this._redeemedCouponService.addRedeemedCoupon(redeemedCoupon).subscribe({
          next:()=>this._toastService.success('Coupon redeemed succesfully'),
          error:()=>this._toastService.error('Failed to log redemption')
        });
        this.coupons =this._couponService.getAvailableCoupons();
      }).catch(()=>{
        this._toastService.error('Failed to update points');
      })
    } else {
      this._toastService.error('Not enough points to redeem this coupon.');
    }
  }

  openCouponHistory(){
    this._router.navigate(['/tabs/profile/coupon-history']);
  }
}
