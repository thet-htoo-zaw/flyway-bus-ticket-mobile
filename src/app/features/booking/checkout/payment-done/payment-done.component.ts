
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SeatMap } from 'src/app/core/models/seat-map.model';

import { Ticket } from 'src/app/core/models/ticket.models';
import { BookingService } from 'src/app/core/services/booking.service';
import { PaymentService } from 'src/app/core/services/payment.service';
import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-payment-done',
  templateUrl: './payment-done.component.html',
  styleUrls: ['./payment-done.component.scss'],
  imports: [SharedModule]
})
export class PaymentDoneComponent  implements OnInit {

  
  tickets!: Ticket[];
  seatmap?: SeatMap;

  constructor(private paymentService: PaymentService, private activatedRouter: ActivatedRoute, private router: Router,
              private bookingService: BookingService) { }
  
  
  ngOnInit() {
    //TODO: fix these

    this.tickets = this.paymentService.getTicketsData();
    this.seatmap = this.paymentService.getSeatmapData();

    const paymentToken = this.paymentService.getPaymentToken();

    this.paymentService.clearTicketsData();
    this.paymentService.clearSeatmapData();
    this.paymentService.clearTicketsData();

      if (paymentToken) {
        
        this.checkPaymentStatus(paymentToken);
      }
  }

  checkPaymentStatus(paymentToken: string) {
    this.paymentService.getPaymentStatus(paymentToken).subscribe((response) => {
      console.log("this is status response code", response.respCode);
      if(response.respCode == "0000") {
        this.bookTicketandUpdateSeatMap(this.tickets, this.seatmap);
        this.router.navigate(['/tabs/booking/book-ticket/payment-successful']);
      } else {
        this.router.navigate(['/tabs/booking/book-ticket/payment-failed']);
      }
    })
  }

  bookTicketandUpdateSeatMap(tickets: Ticket[], seatmap?: SeatMap) {
    tickets.forEach((ticket) => {
      this.bookingService.bookTicket(ticket).subscribe((response) => {

      })
    })

    // this.bookingService.updateSeatmap(seatmap).subscribe((response) => {

    // })
  }
}
