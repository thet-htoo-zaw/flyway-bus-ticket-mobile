import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Bus } from 'src/app/core/models/bus.models';
import { Route } from 'src/app/core/models/route.models';
import { Seat } from 'src/app/core/models/seat.models';
import { Seatmap } from 'src/app/core/models/seatmap.models';
import { BookingService } from 'src/app/core/services/booking.service';

@Component({
  selector: 'app-select-seats',
  templateUrl: './select-seats.page.html',
  styleUrls: ['./select-seats.page.scss'],
  standalone: false
})
export class SelectSeatsPage implements OnInit {

  constructor(private bookingService: BookingService, private router: ActivatedRoute) { }

  routeId: number = 0;

  //TODO: FIX THE BINDINGS INTO 2 WAY AND 1 WAY ACCORDINGLY WITH PAYMENT PAGE AND OTHER PAGES

  seats: Seat[] = [];
  leftSeatRows: Seat[][] = [];
  rightSeats: Seat[] = [];
  @Input() selectedSeats: number[] = [];
  @Output() selectedSeatsChange = new EventEmitter<number[]>();
  @Input() totalAmount = 0;
  @Output() totalAmountChange = new EventEmitter<number>();
  @Input() selectedPaymentMethod: string[] = [];
  @Output() selectedPaymentMethodChange = new EventEmitter<string[]>();
  @Input() route!: Route;
  @Output() routeChange = new EventEmitter<Route>();
  @Input() bus!: Bus;
  @Output() busChange = new EventEmitter<Bus>();
  @Input() seatmap!: Seatmap;
  @Output() seatmapChange = new EventEmitter<Seatmap>();

  ngOnInit() {
    this.router.queryParams.subscribe(params => {
      this.routeId = params['routeId'];
      
      if (this.routeId) {
        this.loadData();
      }
    });
  }

  loadData() {
    this.bookingService.getRoutebyId(this.routeId).subscribe((route: Route) => {
      this.route = route;
      this.bookingService.getBusById(route.bus_id).subscribe((bus: Bus) => {
        this.bus = bus;
        this.bookingService.getSeatmapByRouteId(this.routeId).subscribe((seatmap: Seatmap[]) => {
          this.seatmap = seatmap[0];
          this.seatmapChange.emit(this.seatmap);
          this.fillSeats();

          //TODO: this is just quick easy impl for demo, fix this asap
          this.routeChange.emit(this.route);
          this.busChange.emit(bus);
        })
      })
     
    });
  }

  fillSeats() {
    this.seats = [];
    for (let i = 1; i <= this.bus.totalSeats; i++) {
      const isTaken = this.seatmap.seats_taken.includes(i);
      this.seats.push({ seatNumber: i, isAvailable: !isTaken });
    }
  
    this.leftSeatRows = [];
    this.rightSeats = [];
  
    for (let i = 0; i < this.seats.length; i += 3) {
      const row: Seat[] = [];
  

      if (this.seats[i]) row.push(this.seats[i]);
      if (this.seats[i + 1]) row.push(this.seats[i + 1]);
      this.leftSeatRows.push(row);

      if (this.seats[i + 2]) this.rightSeats.push(this.seats[i + 2]);
    }
  }

  toggleSeatSelection(seat: Seat): void {
    if (!seat.isAvailable) return;
  
    const seatIndex = this.selectedSeats.indexOf(seat.seatNumber);
  
    if (seatIndex !== -1) {
      this.selectedSeats.splice(seatIndex, 1);
      this.totalAmount -= this.route.ticket_price;
    } else {
      this.totalAmount += this.route.ticket_price;
      this.selectedSeats.push(seat.seatNumber);
    }
    this.selectedSeatsChange.emit([...this.selectedSeats]); 
    this.totalAmountChange.emit(this.totalAmount);
  }

  async refreshSeats(event: any) {
    try {
      this.loadData();
    } catch (error) {
      
    } finally {
      event.target.complete();
    }
  }
  
}