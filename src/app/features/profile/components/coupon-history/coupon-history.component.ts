import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RedeemedCoupons } from 'src/app/core/models/redeemed-coupons.model';
import { AuthService } from 'src/app/core/services/auth.service';
import { RedeemedcouponService } from 'src/app/core/services/redeemedcoupon.service';
import { ToastService } from 'src/app/core/services/toast.service';
import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-coupon-history',
  templateUrl: './coupon-history.component.html',
  styleUrls: ['./coupon-history.component.scss'],
  imports: [SharedModule, CommonModule]
})
export class CouponHistoryComponent implements OnInit {
  redeemedCoupons: RedeemedCoupons[] = [];

  groupedCoupons: { [title: string]: RedeemedCoupons[] } = {};
  couponTitles :string[]=[];

  constructor(
    private _redeemedCouponService: RedeemedcouponService,
    private _authServie: AuthService,
    private _toastService: ToastService
  ) { }

  ngOnInit() {
    const userId = this._authServie.getCurrentUser()!.id;
    if (userId) {
      this._redeemedCouponService.getRedeemedCouponsByUser(userId).subscribe({
        next: (coupons) => {
          this.redeemedCoupons = coupons;
          this.groupCouponsByTitle();
        },
        error: () => this._toastService.error('Failed to load redeemed coupons.')
      });
    }
  }

  private groupCouponsByTitle(){
    this.groupedCoupons = this.redeemedCoupons.reduce((acc,coupon)=>{
      if(!acc[coupon.title]){
        acc[coupon.title]=[];
      }
      acc[coupon.title].push(coupon);
      return acc;
    }, {} as {[title:string]:RedeemedCoupons[]});
    this.couponTitles = Object.keys(this.groupedCoupons);
  }

}
