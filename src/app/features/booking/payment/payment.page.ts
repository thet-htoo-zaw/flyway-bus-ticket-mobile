
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { InAppBrowser } from '@awesome-cordova-plugins/in-app-browser/ngx';
import { Bus } from 'src/app/core/models/bus.models';
import { Route } from 'src/app/core/models/route.models';
import { SeatMap } from 'src/app/core/models/seat-map.model';
import { Seat } from 'src/app/core/models/seat.models';
import { Ticket } from 'src/app/core/models/ticket.model';
import { User } from 'src/app/core/models/user.models';
import { AuthService } from 'src/app/core/services/auth.service';
import { LanguageService } from 'src/app/core/services/language.service';
import { PaymentService } from 'src/app/core/services/payment.service';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.page.html',
  styleUrls: ['./payment.page.scss'],
  standalone: false
})
export class PaymentPage implements OnInit {

  currentStep = 0
  selectedSeats: number[] = [];
  totalAmount: number = 0;
  selectedPaymentMethod: string[] = [];
  bus!: Bus;
  route!: Route;
  paymentToken!: string;
  tickets: Ticket[] = [];
  seatmap!: SeatMap;
  userId: number | undefined = 0;
  name: string = '';
  phone: string = '';

  constructor(private paymentService: PaymentService, private iab: InAppBrowser,
    private languageService: LanguageService, private router: Router, private authService: AuthService) { }

  ngOnInit() {
    this.userId = this.authService.getCurrentUser()?.id;
  }

  changeStep(step: number) {
    this.currentStep = step;
  }

  doPayment() {
    this.paymentService.doPayment(this.totalAmount, "Flyway Ticket Purchase", this.selectedPaymentMethod, "https://www.youtube.com/", this.languageService.getLanguage()).subscribe((response) => {
      this.paymentToken = response.paymentToken;
      const browser = this.iab.create(response.webPaymentUrl, '_blank', {
        hideurlbar: 'yes',
        toolbar: 'no',
        location: 'no'
      });
      

      console.log(this.selectedSeats);
      console.log(this.userId)
      console.log(this.seatmap);

      // this.selectedSeats.forEach((seat) => {
      //   this.tickets.push({
      //     user_id: this.userId,
      //     route_id: this.route.id.toString(),
      //     bus_id: this.bus.id,
      //     name: this.name,
      //     phone: this.phone,
      //     seat_number: seat,
      //     status: 'booked' ,
      //     booking_time: new Date().toISOString(),
      //     confirmed_by_staff: false
      //   });

        this.seatmap.available_seats -= 1;
        this.seatmap.seats_taken.push(seat);
      })

      browser.on('loadstart').subscribe((event) => {
        if (event.url.includes('https://www.youtube.com/')) {
          browser.close();
          this.paymentService.setPaymentToken(this.paymentToken);
          this.paymentService.setTicketsData(this.tickets);
          this.paymentService.setSeatmapData(this.seatmap);

          this.router.navigate(['/tabs/booking/book-ticket/payment-done']);
        }
      });

      browser.on('exit').subscribe(() => {
        
        this.paymentService.setPaymentToken(this.paymentToken);
        this.paymentService.setTicketsData(this.tickets);
        this.paymentService.setSeatmapData(this.seatmap);

        this.router.navigate(['/tabs/booking/book-ticket/payment-done']);

      });
    });
  }
}