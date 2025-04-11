import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { tick } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { Bus } from 'src/app/core/models/bus.models';
import { Route } from 'src/app/core/models/route.models';
import { Terminal } from 'src/app/core/models/terminal.models';
import { Ticket } from 'src/app/core/models/ticket.models';
import { FileDownloadService } from 'src/app/core/services/file-download.service';
import { ToastService } from 'src/app/core/services/toast.service';
import { TrackingService } from 'src/app/core/services/tracking.service';

@Component({
  selector: 'app-view-details',
  templateUrl: './view-details.page.html',
  styleUrls: ['./view-details.page.scss'],
  standalone: false
})
export class ViewDetailsPage implements OnInit {

  @ViewChild('savePhoto', { static: false }) saveElement!: ElementRef;

  ticket: Ticket | null = null;
  bus: Bus | null = null;
  route: Route | null = null;
  fromTerminal: Terminal | null = null;
  toTerminal: Terminal | null = null;

  constructor(
    private _activatedRoute: ActivatedRoute,
    private _trackingService: TrackingService,
    private _fileDownloadServie: FileDownloadService,
    private _toastService: ToastService
  ) { }

  ngOnInit() {
    this.getDetails();
  }

  getDetails() {
    const ticketId = Number(this._activatedRoute.snapshot.paramMap.get('id'));
    console.log(ticketId);

    if (!ticketId) {
      this._toastService.error('Invalid ticket ID.');
      return;
    }

    this._trackingService.getTicketById(ticketId).subscribe({
      next: (ticket) => {
        this.ticket = ticket;

        this._trackingService.getBusById(ticket.bus_id).subscribe({
          next: (bus) => {
            this.bus = bus;
          },
          error: () => this._toastService.error('Failed to load bus details.')
        });

        this._trackingService.getRouteById(ticket.route_id).subscribe({
          next: (route) => {
            this.route = route;

            this._trackingService.getTerminalId(route.from_terminal_id).subscribe({
              next: (fromTerminal) => {
                this.fromTerminal = fromTerminal;
              },
              error: () => this._toastService.error('Failed to load departure terminal.')
            });

            this._trackingService.getTerminalId(route.to_terminal_id).subscribe({
              next: (toTerminal) => {
                this.toTerminal = toTerminal;
              },
              error: () => this._toastService.error('Failed to load arrival terminal.')
            });
          },
          error: () => this._toastService.error('Failed to load route information.')
        });
      },
      error: () => this._toastService.error('Ticket not found or failed to load ticket details.')
    });
  }

  saveScreenShot() {
    const elementToDownload = this.saveElement;
    this._fileDownloadServie.downloadElement(elementToDownload);
  }

}
