import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { RedeemedCoupons } from '../models/redeemed-coupons.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RedeemedcouponService {

  private redeemedcouponUrl = environment.apiUrl + '/redeemedcoupons';

  constructor(private http: HttpClient) { }

  addRedeemedCoupon(coupon: RedeemedCoupons): Observable<RedeemedCoupons> {
    return this.http.post<RedeemedCoupons>(this.redeemedcouponUrl, coupon);
  }

  getRedeemedCouponsByUser(userId: number): Observable<RedeemedCoupons[]> {
    return this.http.get<RedeemedCoupons[]>(`${this.redeemedcouponUrl}?user_id=${userId}`);
  }

  deleteRedeemedCoupon(id: number): Observable<void> {
    return this.http.delete<void>(`${this.redeemedcouponUrl}/${id}`);
  }

  markasUsed(id: number) {
    return this.http.patch(`${this.redeemedcouponUrl}/${id}`, { used: true });
  }

  
}
