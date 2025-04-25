import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { tick } from '@angular/core/testing';
import { Bus } from 'src/app/core/models/bus.models';
import { Route } from 'src/app/core/models/route.models';
import { Terminal } from 'src/app/core/models/terminal.models';
import { Ticket } from 'src/app/core/models/ticket.models';
import { ActivatedRoute, Router } from '@angular/router';
import { NavController, PopoverController } from '@ionic/angular';
import { FileDownloadService } from 'src/app/core/services/file-download.service';
import { ToastService } from 'src/app/core/services/toast.service';
import { TrackingService } from 'src/app/core/services/tracking.service';
import { PopoverComponent } from 'src/app/shared/components/popover/popover.component';
import { Directory, Filesystem } from '@capacitor/filesystem';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-view-details',
  templateUrl: './view-details.page.html',
  styleUrls: ['./view-details.page.scss'],
  standalone: false
})
export class ViewDetailsPage implements OnInit {

  @ViewChild('saveImage', { static: false }) saveElement!: ElementRef;

  ticket: Ticket | null = null;
  bus: Bus | null = null;
  route: Route | null = null;
  fromTerminal: Terminal | null = null;
  toTerminal: Terminal | null = null;
  isPopoverOpen: boolean = false;
  popoverEvent: any = null;

  constructor(
    private _activatedRoute: ActivatedRoute,
    private _trackingService: TrackingService,
    private _fileDownloadServie: FileDownloadService,
    private _toastService: ToastService,
    private _popoverCrl: PopoverController,
    private _router: Router,
    private navCtrl: NavController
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

  saveImage(): void {
    const element = document.getElementById('saveImage');
    if (!element) {
      console.error('Image div not found');
      return;
    }

    element.style.display = 'block';

    setTimeout(async () => {
      try {
        const canvas = await html2canvas(element, {
          scale: 2,
          backgroundColor: '#ffffff',
          useCORS: true,
        });

        const base64 = canvas.toDataURL('image/png').split(',')[1];
        const fileName = `receipt_${new Date().getTime()}.png`;

        await Filesystem.writeFile({
          path: `FlyWay/${fileName}`,
          data: base64,
          directory: Directory.Documents,
          recursive: true,
        });

      } catch (err) {

      } finally {
        element.style.display = 'none';
      }
    }, 100);

    this._toastService.success('Image is saved successfully!');
  }

  callNow() {
    window.open('tel:09751939730', '_system');
  }

  async presentPopover(ev: any) {
    ev.target.blur();
    const popover = await this._popoverCrl.create({
      component: PopoverComponent,
      event: ev,
      translucent: true
    });
    await popover.present();

    const { data } = await popover.onDidDismiss();

    if (data?.action === 'Save Image') {
      this.saveImage();
    } else if (data?.action === 'About') {
      this._router.navigate(['/menu/aboutus']);
    } else if (data?.action === 'Tracking') {
      this._router.navigate(['/tabs/tracking']);
    }
  }

  goBack() {
    this.navCtrl.back();
  }

}
