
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
  userId?: number;
  name?: string = '';
  phone?: string = '';

  constructor(private paymentService: PaymentService, private iab: InAppBrowser,
    private languageService: LanguageService, private router: Router, private authService: AuthService) { }

  ngOnInit() {
    this.userId = this.authService.getCurrentUser()?.id;
    this.name = this.authService.getCurrentUser()?.name;
    this.phone = this.authService.getCurrentUser()?.phone;
  }

  changeStep(step: number) {
    this.currentStep = step;
    this.userId = this.authService.getCurrentUser()?.id;
    this.name = this.authService.getCurrentUser()?.name;
    this.phone = this.authService.getCurrentUser()?.phone;
  }

  doPayment() {
    this.paymentService.doPayment(this.totalAmount, "Flyway Ticket Purchase", this.selectedPaymentMethod, "https://payment-success.flyway.com/", this.languageService.getLanguage() == 'mm' ? 'my': 'en').subscribe((response) => {
      this.paymentToken = response.paymentToken;
      

      this.selectedSeats.forEach((seat) => {
        if(this.tickets.length != this.selectedSeats.length) {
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
      })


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
        this.paymentService.setTotalAmount(this.totalAmount);

        this.router.navigate(['/tabs/booking/book-ticket/payment-done']);

      });
    });
  }
}