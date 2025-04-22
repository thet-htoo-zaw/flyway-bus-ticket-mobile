import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Bus } from 'src/app/core/models/bus.models';
import { Route } from 'src/app/core/models/route.models';
import { Terminal } from 'src/app/core/models/terminal.models';
import { Ticket } from 'src/app/core/models/ticket.models';
import { BookingService } from 'src/app/core/services/booking.service';
import { PaymentService } from 'src/app/core/services/payment.service';
import { SharedModule } from 'src/app/shared/shared.module';
import { Directory, Filesystem } from '@capacitor/filesystem';
import html2canvas from 'html2canvas';
import { ToastService } from 'src/app/core/services/toast.service';

@Component({
  selector: 'app-show-receipt',
  templateUrl: './show-receipt.component.html',
  styleUrls: ['./show-receipt.component.scss'],
  imports: [SharedModule, CommonModule],
})
export class ShowReceiptComponent  implements OnInit {

  tickets: Ticket[] = [];
  invoiceNumber: string = '';
  from_terminal!: Terminal;
  to_terminal!: Terminal;
  route!: Route;
  bus!: Bus;
  totalAmount: number = 0;
  ticketIds: (number | undefined)[] = [];
  
  constructor(private paymentService: PaymentService, private bookingService: BookingService, private router: Router, 
              private toast: ToastService) { }

  ngOnInit() {
    this.tickets = this.paymentService.getTicketsData();
    this.invoiceNumber = this.paymentService.getInvoiceNumber();
    this.totalAmount = this.paymentService.getTotalAmount();
    this.ticketIds = this.paymentService.getTicketIds();
    this.getData();
  }


  getData() {
    this.bookingService.getRoutebyId(+(this.tickets[0].route_id)).subscribe((route) => {
      this.route = route;
      this.bookingService.getTerminalById(route.from_terminal_id).subscribe((from_terminal) => {
        this.from_terminal = from_terminal;
      });
      this.bookingService.getTerminalById(route.to_terminal_id).subscribe((to_terminal) => {
        this.to_terminal = to_terminal;
      });
      this.bookingService.getBusById(route.bus_id).subscribe((bus) => {
        this.bus = bus;
      });
    })
  }

  routeToBooking(): void {
    this.router.navigate(['/tabs/booking']);
  }

  saveReceipt(): void {
    const element = document.getElementById('receipt-capture');
    if (!element) {
      console.error('Receipt div not found');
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

    this.toast.success('Receipt saved');
  }
}
