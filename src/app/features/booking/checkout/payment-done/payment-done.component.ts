
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { Seatmap } from 'src/app/core/models/seatmap.models';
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
export class PaymentDoneComponent implements OnInit {


  tickets!: Ticket[];
  seatmap?: Seatmap;
  invoiceNumber!: string;
  ticketIds: (number | undefined)[] = [];

  constructor(private paymentService: PaymentService, private activatedRouter: ActivatedRoute, private router: Router,
    private bookingService: BookingService) { }


  ngOnInit() {

    this.tickets = this.paymentService.getTicketsData();
    this.seatmap = this.paymentService.getSeatmapData();

    const paymentToken = this.paymentService.getPaymentToken();

    this.paymentService.clearPaymentToken();
    this.paymentService.clearSeatmapData();

    if (paymentToken) {

      this.checkPaymentStatus(paymentToken);
    }
  }

  checkPaymentStatus(paymentToken: string) {
    this.paymentService.getPaymentStatus(paymentToken).subscribe((response) => {
      console.log("this is status response code", response.respCode);
      if (response.respCode == "0000") {
        this.invoiceNumber = response.invoiceNo;
        this.bookTicketandUpdateSeatMap2(this.tickets, this.seatmap);
        this.paymentService.setInvoiceNumber(this.invoiceNumber);

        this.router.navigate(['/tabs/booking/book-ticket/payment-successful']);
      } else {
        this.router.navigate(['/tabs/booking/book-ticket/payment-failed']);
      }
    })
  }

  bookTicketandUpdateSeatMap(tickets: Ticket[], seatmap?: Seatmap) {
    tickets.forEach((ticket) => {
      this.bookingService.bookTicket(ticket).subscribe((response) => {
        this.ticketIds.push(response.id);
      });
    });

    this.bookingService.updateSeatmap(seatmap).subscribe((response) => {

    });
  }

  bookTicketandUpdateSeatMap2(tickets: Ticket[], seatmap?: Seatmap) {
    const bookingRequests = tickets.map(ticket =>
      this.bookingService.bookTicket(ticket)
    );

    forkJoin(bookingRequests).subscribe((responses) => {
      responses.forEach(res => {
        console.log("test here", res.id);
      })
      this.ticketIds = responses.map(res => res.id);

      this.bookingService.updateSeatmap(seatmap).subscribe(() => {
        this.paymentService.saveInvoice(this.ticketIds, this.invoiceNumber).subscribe((response) => {
        });
      });
    });
  }
}
