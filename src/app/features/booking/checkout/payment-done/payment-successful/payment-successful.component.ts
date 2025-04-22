import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonIcon } from "@ionic/angular/standalone";
import { Ticket } from 'src/app/core/models/ticket.models';
import { PaymentService } from 'src/app/core/services/payment.service';
import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-payment-successful',
  templateUrl: './payment-successful.component.html',
  styleUrls: ['./payment-successful.component.scss'],
  imports: [SharedModule]
})
export class PaymentSuccessfulComponent  implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
    setTimeout(() => {
      this.router.navigate(['/tabs/booking/book-ticket/show-receipt']); 
    }, 3000);
  }

}
