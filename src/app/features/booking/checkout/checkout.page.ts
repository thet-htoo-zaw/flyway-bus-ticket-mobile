import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Bus } from 'src/app/core/models/bus.models';
import { Route } from 'src/app/core/models/route.models';
import { SeatMap } from 'src/app/core/models/seat-map.model';
import { Terminal } from 'src/app/core/models/terminal.models';
import { UserPoints } from 'src/app/core/models/user-points.models';
import { AuthService } from 'src/app/core/services/auth.service';
import { BookingService } from 'src/app/core/services/booking.service';
import { PointService } from 'src/app/core/services/point.service';
import { ValidatorFn } from '@angular/forms';
import { N } from '@angular/core/navigation_types.d-DgDrF5rp';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.page.html',
  styleUrls: ['./checkout.page.scss'],
  standalone: false
})
export class CheckoutPage implements OnInit {

  constructor(
    private bookingService: BookingService,
    private _pointService: PointService,
    private _authService: AuthService
  ) {
  }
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
  @Input() name?: string;
  @Output() nameChange = new EventEmitter<string>();
  @Input() phone?: string;
  @Output() phoneChange = new EventEmitter<string>();
  @Input() seatmap!: SeatMap;
  @Output() seatmapChange = new EventEmitter<SeatMap>();

  @Input() userPoints: UserPoints | null=null;
  @Output() userPointsChange = new EventEmitter<UserPoints>();

  @Input() redeemPoints: number = 0;
  @Output() redeemPointsChange = new EventEmitter<number>();

  from_terminal!: Terminal;
  to_terminal!: Terminal;
  finalPrice: number = 0;

  ngOnInit() {
    console.log(this.name, this.phone);

    this.finalPrice = this.totalAmount;

    this.bookingService.getTerminalById(this.route.from_terminal_id).subscribe((terminal) => {
      this.from_terminal = terminal;
    });

    this.bookingService.getTerminalById(this.route.to_terminal_id).subscribe((terminal) => {
      this.to_terminal = terminal;
    });

  }

  selectPaymentMethod(method: string) {
    this.selectedPaymentMethod = [method];
    this.selectedPaymentMethodChange.emit(this.selectedPaymentMethod);
  }

  onRedeemPointsChange(event: any) {

    let value = parseInt(event.detail.value, 10) || 0;

    // const availablePoints = this.userPoints!.total_points - this.userPoints!.redeemed_points;
    const availablePoints = this.userPoints!.total_points;
    if (value > availablePoints) {
      this.redeemPoints = availablePoints;
      return;
    } else if (value > this.totalAmount) {
      this.redeemPoints = this.totalAmount;
    } else {
      this.redeemPoints = value;
    }

    this.finalPrice = this.totalAmount - this.redeemPoints;

    this.redeemPointsChange.emit(this.redeemPoints);
    this.totalAmountChange.emit(this.finalPrice);
  }

}
