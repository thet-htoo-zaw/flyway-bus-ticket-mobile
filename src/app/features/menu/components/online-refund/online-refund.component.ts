import { Component, OnInit } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-online-refund',
  templateUrl: './online-refund.component.html',
  styleUrls: ['./online-refund.component.scss'],
  imports:[SharedModule]
})
export class OnlineRefundComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
