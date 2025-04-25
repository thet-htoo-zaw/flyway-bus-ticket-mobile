import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { AuthService } from 'src/app/core/services/auth.service';
import { Seat } from 'src/app/core/models/seat.models';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { User } from 'src/app/core/models/user.models'; 
import { SeatMap } from 'src/app/core/models/seat-map.model';

@Component({
  selector: 'app-enter-info',
  templateUrl: './enter-info.page.html',
  styleUrls: ['./enter-info.page.scss'],
  standalone: false
})
export class EnterInfoPage implements OnInit {

  constructor(private authService: AuthService, private fb: FormBuilder) { }
  @Input() selectedSeats: number[] = [];
  @Output() selectedSeatsChange = new EventEmitter<number[]>();
  @Input() totalAmount: number = 0;
  @Output() totalAmountChange = new EventEmitter<number>();
  @Input() selectedPaymentMethod: string[] = [];
  @Output() selectedPaymentMethodChange = new EventEmitter<string[]>();
  currentUser!: User | null;
  @Input() name?: string;
  @Output() nameChange = new EventEmitter<string>();
  @Input() phone?: string;
  @Output() phoneChange = new EventEmitter<string>();
  @Input() seatmap!: SeatMap;
  @Output() seatmapChange = new EventEmitter<SeatMap>();

  form!: FormGroup;

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser(); 
    this.buildForm();
  }

  buildForm() {

    this.form = this.fb.group({
      name: [this.currentUser?.name, Validators.required],
      phone: [this.currentUser?.phone, [Validators.required, Validators.pattern('^[0-9]{10}$')]],
    });

    if(this.currentUser != null) {
      this.form.controls['name'].setValue(this.currentUser.name);
      this.form.controls['phone'].setValue(this.currentUser.phone);
    }
  }

  onNameChange(newName: string) {
    this.nameChange.emit(newName); 
  }

  onPhoneChange(newPhone: string) {
    this.phoneChange.emit(newPhone); 
  }

}