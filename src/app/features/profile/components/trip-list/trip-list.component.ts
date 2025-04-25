import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { forkJoin, map, mergeMap } from 'rxjs';
import { Route } from 'src/app/core/models/route.models';
import { Terminal } from 'src/app/core/models/terminal.models';
import { AuthService } from 'src/app/core/services/auth.service';
import { TrackingService } from 'src/app/core/services/tracking.service';
import { TicketData } from 'src/app/features/tracking/ticket-data.model';
import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-trip-list',
  templateUrl: './trip-list.component.html',
  styleUrls: ['./trip-list.component.scss'],
  imports: [SharedModule, CommonModule, FormsModule]
})
export class TripListComponent implements OnInit {

  tickets: TicketData[] = [];
  filteredTickets: TicketData[] = [];
  routes: Route[] = [];
  terminals: Terminal[] = [];
  searchStatus: string = '';
  currentUserId: number | undefined = 0;

  constructor(
    private _trackingService: TrackingService,
    private _router: Router,
    private _authService: AuthService
  ) {
    this.currentUserId = this._authService.getCurrentUser()?.id;
  }

  ngOnInit() {
    if (this.currentUserId) {
      this.getTripHistory();
    }
  }

  getTripHistory() {
    this._trackingService.getTicketByUserId(this.currentUserId!).pipe(mergeMap((tickets) => {
      const ticketRequests = tickets.map(ticket =>
        forkJoin({
          route: this._trackingService.getRouteById(ticket.route_id)
        }).pipe(
          mergeMap(({ route }) =>
            forkJoin({
              fromTerminal: this._trackingService.getTerminalId(route.from_terminal_id),
              toTerminal: this._trackingService.getTerminalId(route.to_terminal_id)
            }).pipe(
              map(({ fromTerminal, toTerminal }) => ({
                ...ticket,
                from_Terminal_Name: fromTerminal.name,
                to_Terminal_Name: toTerminal.name
              }))
            )
          )
        )
      )
      return forkJoin(ticketRequests);
    })).subscribe(tickets => {
      this.tickets = tickets;
      this.filteredTickets = this.tickets;
    })
  }

  filterTripHistory(): void {
    this.filteredTickets = this.tickets.filter(ticket => {
      const matchedStatus = this.searchStatus ? ticket.status === this.searchStatus : true;
      return matchedStatus;
    })
  }

  viewDetials(ticketId?: number) {
    this._router.navigate(['/tabs/tracking/view-details', ticketId]);
  }

  goToTracking() {
    this.errorFix();
    this._router.navigate(['/tabs/tracking']);
  }
  goToBooking() {
    this.errorFix();
    this._router.navigate(['/tabs/booking']);
  }

  errorFix() {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }
}
