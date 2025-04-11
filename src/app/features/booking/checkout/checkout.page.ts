import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Bus } from 'src/app/core/models/bus.models';
import { Route } from 'src/app/core/models/route.models';
import { SeatMap } from 'src/app/core/models/seat-map.model';
import { Terminal } from 'src/app/core/models/terminal.models';
import { BookingService } from 'src/app/core/services/booking.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.page.html',
  styleUrls: ['./checkout.page.scss'],
  standalone: false
})
export class CheckoutPage implements OnInit {

  constructor(private bookingService: BookingService) { }
  @Input() selectedSeats: number[] = [];
  @Output() selectedSeatsChange = new EventEmitter<number[]>();
  @Input() totalAmount: number = 0;
  @Output() totalAmountChange = new EventEmitter<number>();
  @Input() selectedPaymentMethod: string[] = [];
  @Output() selectedPaymentMethodChange = new EventEmitter<string[]>();
  @Input() route!: Route;
  @Output() routeChange = new EventEmitter<Route>();
  @Input() bus!: Bus;
  @Output() busChange = new EventEmitter<Bus>();
  @Input() name!: string;
  @Output() nameChange = new EventEmitter<string>();
  @Input() phone!: string;
  @Output() phoneChange = new EventEmitter<string>();
  @Input() seatmap!: SeatMap;
  @Output() seatmapChange = new EventEmitter<SeatMap>();

  from_terminal!: Terminal;
  to_terminal!: Terminal;

  ngOnInit() {
    console.log(this.name, this.phone)
    this.bookingService.getTerminalById(this.route.from_terminal_id).subscribe((terminal) => {
      this.from_terminal = terminal;
      console.log(this.from_terminal);
    })

    this.bookingService.getTerminalById(this.route.to_terminal_id).subscribe((terminal) => {
      this.to_terminal = terminal;
      console.log(this.to_terminal);
    })
  }

  selectPaymentMethod(method: string) {
    this.selectedPaymentMethod = [ method ];
    this.selectedPaymentMethodChange.emit(this.selectedPaymentMethod);
  }
}
