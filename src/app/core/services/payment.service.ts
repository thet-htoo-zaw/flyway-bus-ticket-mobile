import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  constructor(private http: HttpClient) { }

  doPayment(amount: number, description: string, paymentMethod: string[], frontendReturnUrl: string, locale: string): Observable<any> {
    return this.http.post<any>(`https://music-app-api-test.vercel.app/api/payment/`, { amount, description, paymentMethod, frontendReturnUrl, locale})
  }

  getPaymentStatus(paymentToken: any): Observable<any> {
    console.log('this is token in service', paymentToken);
    return this.http.post<any>(`https://music-app-api-test.vercel.app/api/paymentStatus/`, { paymentToken })
  }
}
