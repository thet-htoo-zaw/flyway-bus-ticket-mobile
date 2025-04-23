import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IonContent, ToastController } from '@ionic/angular';
import { TrackingService } from 'src/app/core/services/tracking.service';
import { TicketData } from './ticket-data.model';
import { Router } from '@angular/router';
import { ToastService } from 'src/app/core/services/toast.service';
import { LanguageService } from 'src/app/core/services/language.service';

@Component({
  selector: 'app-tracking',
  templateUrl: './tracking.page.html',
  styleUrls: ['./tracking.page.scss'],
  standalone: false
})
export class TrackingPage implements OnInit {

  selectedLanguage!: string;

  @ViewChild(IonContent) content!: IonContent;
  @ViewChild('bookingInfo') bookingInfo!: ElementRef;


  trackForm !: FormGroup;
  ticket: TicketData | null = null;

  constructor(
    private _trackingService: TrackingService,
    private _fb: FormBuilder,
    private _router: Router,
    private _toastService: ToastService,
    private _languageService: LanguageService
  ) {
    this.trackForm = this._fb.group({
      phone: ['', [Validators.required]],
      bookingId: ['', [Validators.required]],
    });
  }

  ngOnInit() {
    this.selectedLanguage = this._languageService.getLanguage();
  }

  async trackBooking() {
    const { phone, bookingId } = this.trackForm.value;

    this._trackingService.getTickets().subscribe({
      next: async (tickets) => {
        const foundTicket = tickets.find(
          (t) => t.phone === phone && t.id === Number(bookingId)
        );

        if (foundTicket) {
          this._trackingService.getRoutes().subscribe({
            next: (routes) => {
              const route = routes.find(r => r.id === foundTicket.route_id);
              if (route) {
                this._trackingService.getTerminals().subscribe({
                  next: (terminals) => {
                    const fromTerminal = terminals.find(t => t.id === route.from_terminal_id);
                    const toTerminal = terminals.find(t => t.id === route.to_terminal_id);

                    this.ticket = {
                      ...foundTicket,
                      from_Terminal_Name: fromTerminal ? fromTerminal.name : 'Unknown',
                      to_Terminal_Name: toTerminal ? toTerminal.name : 'Unknown'
                    };

                    setTimeout(() => {
                      this.scrollToBookingInfo();
                    })
                  },
                  error: () => this._toastService.error('Failed to load terminals. Please try again.')
                });
              } else {
                this._toastService.error('Route information is missing.');
              }
            },
            error: () => this._toastService.error('Failed to load routes. Please try again.')
          });

          this.trackForm.reset();
        } else {
          this.ticket = null;
          this._toastService.error('No ticket found with provided details.');
        }
      },
    });
  }

  viewDetails(ticketId?: number) {
    this._router.navigate(['/tabs/tracking/view-details', ticketId])
  }

  scrollToBookingInfo() {
    const yOffset = this.bookingInfo.nativeElement.offsetTop;
    this.content.scrollToPoint(0, yOffset, 500); // (x, y, duration in ms)
  }

}
