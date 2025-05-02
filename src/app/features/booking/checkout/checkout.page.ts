import { ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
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
import { RedeemedcouponService } from 'src/app/core/services/redeemedcoupon.service';
import { RedeemedCoupons } from 'src/app/core/models/redeemed-coupons.model';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.page.html',
  styleUrls: ['./checkout.page.scss'],
  standalone: false
})
export class CheckoutPage implements OnInit {

  isDropdownOpen: boolean = false;

  constructor(
    private bookingService: BookingService,
    private _pointService: PointService,
    private _authService: AuthService,
    private _redeemedPointService: RedeemedcouponService,
    private _cdr:ChangeDetectorRef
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


  from_terminal!: Terminal;
  to_terminal!: Terminal;

  @Input() redeemedCoupons: RedeemedCoupons[] = [];
  @Output() redeemedCouponsChange = new EventEmitter<RedeemedCoupons>();
  @Input() selectedCoupons!: RedeemedCoupons;
  @Output() selectedCouponsChange = new EventEmitter<RedeemedCoupons>();
  @Input() finalTotal!: number;
  @Output() finalTotalChange = new EventEmitter<number>();

  get discoundAmount(): number {
    return this.selectedCoupons?.required_points || 0;
  }


  ngOnInit() {
    console.log(this.name, this.phone);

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

  toggleCouponDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }


  onCouponChange(coupon: RedeemedCoupons) {
    this.selectedCoupons = coupon;
    this.selectedCouponsChange.emit(coupon);
    this.finalTotal = Math.max(this.totalAmount - (coupon?.required_points || 0), 0);
    this.finalTotalChange.emit(this.finalTotal);
    this.isDropdownOpen = false;
    this._cdr.detectChanges();
  }

}
