import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IonicSlides } from '@ionic/angular';


@Component({
  selector: 'app-popular-destinations',
  templateUrl: './popular-destinations.component.html',
  styleUrls: ['./popular-destinations.component.scss'],
  imports : [CommonModule],
  schemas:[CUSTOM_ELEMENTS_SCHEMA]
})
export class PopularDestinationsComponent  implements OnInit {


  slidesImages = [
    {
      originId: 1,
      destinationId: 2,
      originName: 'YANGON',
      destinationName: 'MANDALAY',
      image: 'https://www.hotelredcanal.com/wp-content/uploads/2017/05/10-1224x507.jpg'
    },
    {
      originId: 1,
      destinationId: 3,
      originName: 'YANGON',
      destinationName: 'NAYPYIDAW',
      image:  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1gvngj8fEgdvwtl5Ifo2tzpIwP5AcFZlfng&s',

    },
    {
      originId: 1,
      destinationId: 19,
      originName: 'YANGON',
      destinationName: 'KALAW',
      image:  'https://pohcdn.com/sites/default/files/styles/paragraph__live_banner__lb_image__1880bp/public/live_banner/Kalaw_0.jpg',

    },
    
  ];
  

  @Output() selectedRoute = new EventEmitter<{
    origin : number,
    destination : number
  }>();


  selectDestination(route : any) {
    this.selectedRoute.emit({
      origin : route.originId,
      destination : route.destinationId
    })

    
  }

  swiperModules = [IonicSlides];

  constructor() { }

  ngOnInit() {}

}
