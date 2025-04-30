
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SeatMap } from 'src/app/core/models/seat-map.model';
import { forkJoin } from 'rxjs';
import { Ticket } from 'src/app/core/models/ticket.models';
import { BookingService } from 'src/app/core/services/booking.service';
import { PaymentService } from 'src/app/core/services/payment.service';
import { SharedModule } from 'src/app/shared/shared.module';
import { ToastService } from 'src/app/core/services/toast.service';
import { PointService } from 'src/app/core/services/point.service';
import { tick } from '@angular/core/testing';
import { PointsHistory } from 'src/app/core/models/points-history.model';
import { PointshistoryService } from 'src/app/core/services/pointshistory.service';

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
  isUsingPoints: boolean = false;

  constructor(
    private paymentService: PaymentService,
    private activatedRouter: ActivatedRoute,
    private router: Router,
    private bookingService: BookingService,
    private toast: ToastService,
    private _pointService: PointService,
    private _pointshistoryService: PointshistoryService
  ) { }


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

    const routeId = tickets[0].route_id!;

    this.bookingService.getRoutebyId(routeId).subscribe((route) => {
      const ticketPrice = route.ticket_price;

      for (let ticket of tickets) {
        ticket.point_earned = ticketPrice * 0.01;
        ticket.point_redeemed = ticket.point_redeemed || 0;
      }

      const bookingRequests = tickets.map(ticket =>
        this.bookingService.bookTicket(ticket)
      );

      forkJoin(bookingRequests).subscribe((responses) => {
        this.ticketIds = responses.map(res => res.id);
        this.paymentService.setTicketIds(this.ticketIds);

        this.bookingService.updateSeatmap(seatmap).subscribe(() => {
          this.paymentService.saveInvoice(this.ticketIds, this.invoiceNumber).subscribe((response) => {
            this.toast.success("Ticket booked successfully!");

            const userId = tickets[0].user_id!;
            let pointsEarned = 0;
            let pointsRedeemed = 0;

            for (let ticket of tickets) {
              pointsEarned += ticket.point_earned || 0;
              pointsRedeemed += ticket.point_redeemed || 0;
            }

            this.bookingService.updateUserPoints(userId, pointsEarned, pointsRedeemed).then(() => {
              this.toast.success('Congratulations!You earned 10% points of ticket price');
            }).catch((error) => {
              console.error('Error updaing User Points:', error.message);

              this.toast.error('Error Updating User Points');
            });

            const pointsHistories: PointsHistory[] = responses.map(response => ({
              user_id: userId,
              ticket_id: response.id!,
              points: ticketPrice * 0.01,
              date: new Date().toISOString(),
              type: 'earned'
            }));

            this._pointshistoryService.addPointsHistory(pointsHistories).then(() => {
              this.toast.success('Points History add successfully');
            }).catch((error) => {
              console.error('Error adding Points History', error);
              this.toast.error('Fail to add Points History');
            });
          });
        });
      });
    });
  }
}
