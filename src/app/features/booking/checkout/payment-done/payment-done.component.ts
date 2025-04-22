
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SeatMap } from 'src/app/core/models/seat-map.model';
import { forkJoin } from 'rxjs';
import { Ticket } from 'src/app/core/models/ticket.models';
import { BookingService } from 'src/app/core/services/booking.service';
import { PaymentService } from 'src/app/core/services/payment.service';
import { SharedModule } from 'src/app/shared/shared.module';
import { ToastService } from 'src/app/core/services/toast.service';

@Component({
  selector: 'app-payment-done',
  templateUrl: './payment-done.component.html',
  styleUrls: ['./payment-done.component.scss'],
  imports: [SharedModule]
})
export class PaymentDoneComponent implements OnInit {


  tickets!: Ticket[];
  seatmap?: SeatMap;
  invoiceNumber!: string;
  ticketIds: (number | undefined)[] = [];

  constructor(private paymentService: PaymentService, private activatedRouter: ActivatedRoute, private router: Router,
    private bookingService: BookingService, private toast: ToastService) { }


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
        this.bookTicketandUpdateSeatMap(this.tickets, this.seatmap);
        this.paymentService.setInvoiceNumber(this.invoiceNumber);

        this.router.navigate(['/tabs/booking/book-ticket/payment-successful']);
      } else {
        this.router.navigate(['/tabs/booking/book-ticket/payment-failed']);
      }
    })
  }


  bookTicketandUpdateSeatMap(tickets: Ticket[], seatmap?: SeatMap) {
    const bookingRequests = tickets.map(ticket =>
      this.bookingService.bookTicket(ticket)
    );

    forkJoin(bookingRequests).subscribe((responses) => {
      this.ticketIds = responses.map(res => res.id);
      this.paymentService.setTicketIds(this.ticketIds);
      this.bookingService.updateSeatmap(seatmap).subscribe(() => {
        this.paymentService.saveInvoice(this.ticketIds, this.invoiceNumber).subscribe((response) => {
          this.toast.success("Ticket booked");
        });
      });
    });
  }
}
