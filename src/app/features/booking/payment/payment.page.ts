
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { InAppBrowser } from '@awesome-cordova-plugins/in-app-browser/ngx';
import { Bus } from 'src/app/core/models/bus.models';
import { Route } from 'src/app/core/models/route.models';
import { SeatMap } from 'src/app/core/models/seat-map.model';
import { AuthService } from 'src/app/core/services/auth.service';
import { LanguageService } from 'src/app/core/services/language.service';
import { PaymentService } from 'src/app/core/services/payment.service';
import { TicketStatus } from 'src/app/core/models/status.enum';
import { Ticket } from 'src/app/core/models/ticket.models';
import { ViewWillEnter } from '@ionic/angular';
import { UserPoints } from 'src/app/core/models/user-points.models';
import { PointService } from 'src/app/core/services/point.service';
import { RedeemedcouponService } from 'src/app/core/services/redeemedcoupon.service';
import { RedeemedCoupons } from 'src/app/core/models/redeemed-coupons.model';
import { N } from '@angular/core/navigation_types.d-DgDrF5rp';
import { ToastService } from 'src/app/core/services/toast.service';


@Component({
  selector: 'app-payment',
  templateUrl: './payment.page.html',
  styleUrls: ['./payment.page.scss'],
  standalone: false
})
export class PaymentPage implements OnInit, ViewWillEnter {

  currentStep = 0
  selectedSeats: number[] = [];
  totalAmount: number = 0;
  selectedPaymentMethod: string[] = [];
  bus!: Bus;
  route!: Route;
  paymentToken!: string;
  tickets: Ticket[] = [];
  seatmap!: SeatMap;
  userId?: number;
  name?: string = '';
  phone?: string = '';
  userPoints: UserPoints | null = null;

  redeemedCoupons: RedeemedCoupons[] = [];
  selectedCoupons!: RedeemedCoupons;

  constructor(
    private paymentService: PaymentService,
    private iab: InAppBrowser,
    private languageService: LanguageService,
    private router: Router,
    private authService: AuthService,
    private _pointService: PointService,
    private _redeemedPointService: RedeemedcouponService,
    private _toastService: ToastService
  ) { }

  ngOnInit() {

  }

  ionViewWillEnter(): void {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      this.userId = currentUser.id;
      this.name = currentUser.name;
      this.phone = currentUser.phone;

      this._redeemedPointService.getRedeemedCouponsByUser(this.userId).subscribe(coupons => {
        this.redeemedCoupons = coupons.filter(c => !c.used);
      });
    }
  }

  changeStep(step: number) {
    this.currentStep = step;
  }

  updateFinalAmount(newAmount : number){
    this.totalAmount = newAmount;
  }

  applyCoupon(coupon: RedeemedCoupons) {
    this.selectedCoupons = coupon;
    this.totalAmount -= coupon.required_points;
    if (this.totalAmount < 0) this.totalAmount = 0;
  }

  doPayment() {

    const finalAmount = this.totalAmount;
    this.paymentService.doPayment(
      finalAmount,
      "Flyway Ticket Purchase",
      this.selectedPaymentMethod,
      "https://payment-success.flyway.com/",
      this.languageService.getLanguage() == 'mm' ? 'my' : 'en').subscribe((response) => {
        this.paymentToken = response.paymentToken;


        this.selectedSeats.forEach((seat) => {
          if (this.tickets.length != this.selectedSeats.length) {
            this.tickets.push({
              user_id: this.userId,
              route_id: this.route.id,
              bus_id: this.bus.id,
              name: this.name,
              phone: this.phone,
              seat_number: seat,
              status: TicketStatus.Booked,
              booking_time: new Date().toISOString(),
            });

            this.seatmap.available_seats -= 1;
            this.seatmap.seats_taken.push(seat);
          }
        });

        if (this.selectedCoupons) {
          this._redeemedPointService.markasUsed(this.selectedCoupons.id!).subscribe(() => {
            this._toastService.success('Coupon marked as used');
          });
        }


        const browser = this.iab.create(response.webPaymentUrl, '_blank', {
          hideurlbar: 'yes',
          toolbar: 'no',
          location: 'no',
          zoom: 'no'
        });

        browser.on('loadstart').subscribe((event) => {
          if (event.url.includes('payment-success')) {
            browser.close();
            // this.paymentService.setPaymentToken(this.paymentToken);
            // this.paymentService.setTicketsData(this.tickets);
            // this.paymentService.setSeatmapData(this.seatmap);
            // console.log("being rerouted from loadstart event");
            // this.router.navigate(['/tabs/booking/book-ticket/payment-done']);
          }
        });

        browser.on('exit').subscribe(() => {

          this.paymentService.setPaymentToken(this.paymentToken);
          this.paymentService.setTicketsData(this.tickets);
          this.paymentService.setSeatmapData(this.seatmap);
          this.paymentService.setTotalAmount(finalAmount);

          this.router.navigate(['/tabs/booking/book-ticket/payment-done']);

        });
      });
  }
}