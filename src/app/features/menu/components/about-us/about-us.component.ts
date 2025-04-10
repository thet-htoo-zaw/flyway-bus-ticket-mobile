import { Component, OnInit } from '@angular/core';
import { SharedModule } from "../../../../shared/shared.module";

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  imports: [SharedModule],
  styleUrls: ['./about-us.component.scss']
})
export class AboutUsComponent  implements OnInit {

  constructor() { }
  heading: string = 'About Us'
  ngOnInit() {}

}
