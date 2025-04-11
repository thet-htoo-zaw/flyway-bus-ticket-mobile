import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonIcon } from "@ionic/angular/standalone";
import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-payment-failed',
  templateUrl: './payment-failed.component.html',
  styleUrls: ['./payment-failed.component.scss'],
  imports: [SharedModule]
})
export class PaymentFailedComponent  implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
    setTimeout(() => {
      this.router.navigate(['/tabs/booking/book-ticket']); // or any fallback page
    }, 3000);
  }

}
