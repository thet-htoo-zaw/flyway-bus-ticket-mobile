import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, retry } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Coupon } from '../models/coupon.model';
import { UserPoints } from '../models/user-points.models';
import { T } from '@angular/cdk/portal-directives.d-a65be59b';
import { ToastService } from './toast.service';

@Injectable({
  providedIn: 'root'
})
export class CouponService {

  private coupons: Coupon[] = [
    { id: 1, title: '5% Off', description: '5% off any ticket', requiredPoints: 1000, redeemed: false },
    { id: 2, title: '10% Off', description: '10% off on next ride', requiredPoints: 2000, redeemed: false },
    { id: 3, title: '30% Off', description: '30% off on VIP ride', requiredPoints: 3000, redeemed: false }
  ]

  private couponUrl = environment.apiUrl + '/coupons';

  private userPointsUrl = environment.apiUrl + '/userpoints'

  constructor(private http: HttpClient,private _toastService :ToastService) { }

  getAvailableCoupons(): Coupon[] {
    return this.coupons;
  }

  redeemCoupon(couponId: number, userPoints: UserPoints): Observable<boolean> {
    const coupon = this.coupons.find(c => c.id === couponId);
    if (!coupon) {
      this._toastService.error('Coupon not found');
      return of(false);
    }
  
    if (coupon.redeemed) {
      this._toastService.error('Coupon already redeemed.');
      return of(false);
    }
  
    if (userPoints.total_points >= coupon.requiredPoints) {
      userPoints.total_points -= coupon.requiredPoints;
      userPoints.redeemed_points += coupon.requiredPoints;
      coupon.redeemed = true;
      this._toastService.success('Coupon redeemed successfully!');
      return of(true);
    } else {
      this._toastService.error('Not enough points to redeem this coupon.');
      return of(false);
    }
  }
   
}
