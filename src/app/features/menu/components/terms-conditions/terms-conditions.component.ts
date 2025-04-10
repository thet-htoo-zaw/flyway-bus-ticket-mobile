import { Component, OnInit } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-terms-conditions',
  templateUrl: './terms-conditions.component.html',
  styleUrls: ['./terms-conditions.component.scss'],
  imports:[SharedModule]
})
export class TermsConditionsComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
