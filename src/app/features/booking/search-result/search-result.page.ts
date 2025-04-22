import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { min } from 'rxjs';
import { Bus } from 'src/app/core/models/bus.models';
import { Route } from 'src/app/core/models/route.models';
import { Terminal } from 'src/app/core/models/terminal.models';
import { BookingService } from 'src/app/core/services/booking.service';
import { TerminalService } from 'src/app/core/services/terminal.service';

@Component({
  selector: 'app-search-result',
  templateUrl: './search-result.page.html',
  styleUrls: ['./search-result.page.scss'],
  standalone: false
})
export class SearchResultPage implements OnInit {

  origin: number = 0;
  destination: number = 0;
  departureDate: string = '';
  seatNumber: number = 0;
  buses: Bus[] = [];
  loading: boolean = true;


  terminals : Terminal[] = [];

  filteredRoutes: Route[] = [];

  constructor(private route: ActivatedRoute,
    private bookingService: BookingService,
    private terminalService: TerminalService,
    private router : Router) 
    { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.origin = Number( params['origin']);
      this.destination = params['destination'];
      this.departureDate = params['departureDate'];
      this.seatNumber = params['seatNumber'];
    }
    )
    this.searchRoutes(this.origin, this.destination, this.departureDate, this.seatNumber);
    this.bookingService.getAllBuses().subscribe((data) => {
      this.buses = data;
      
    }, (error) => { 
      console.error("Error fetching buses", error);
    }
    );
    this.loadTerminals();
    
  }

  loadTerminals() {
    this.terminalService.getAllTerminals().subscribe((data) => {
      this.terminals = data;
      
    }
    , (error) => {
      console.error("Error fetching terminals", error);
    }
    );
  }

  getTerminalNameById(id: number): string {
    const terminal = this.terminals.find(t => t.id == id);
    return terminal ? terminal.name : 'Unknown';
  }
  
  // searchRoutes(origin: number, destination: number, departureDate: string, seatNumber: number) {
  //   this.bookingService.getFilterRouters(origin, destination, departureDate, ).subscribe(
  //     (data) => {
  //       for(let route of data) {
  //         this.bookingService.checkSeatAvailability(route.id, seatNumber).subscribe(
  //           (isAvailable) => {
  //             if(isAvailable) {
  //               this.filteredRoutes.push(route);
  //             }else {
  //               console.log("Not Available", route.id);
  //             }
  //           }
  //         );
          
  //       }
  //     },
  //     (error) => {
  //       console.error("Error fetching filtered routes", error);
  //     }
  //   );
  // }
  searchRoutes(origin: number, destination: number, departureDate: string, seatNumber: number) {
    this.filteredRoutes = [];
    this.loading = true;
  
    this.bookingService.getFilterRouters(origin, destination, departureDate).subscribe(
      (data) => {
        const checkObservables = data.map(route =>
          this.bookingService.checkSeatAvailability(route.id, seatNumber).toPromise().then(isAvailable => {
            if (isAvailable) {
              this.filteredRoutes.push(route);
            }
          })
        );
  
        Promise.all(checkObservables).then(() => {
          setTimeout(() => {
            this.loading = false;
          }, 1000);
        });
      },
      (error) => {
        console.error("Error fetching filtered routes", error);
        this.loading = false;
      }
    );
  }
  


  getBusNameById(id: number): string {
    const bus = this.buses.find(b => b.id == id);
    return bus ? bus.name : 'Unknown';
  }

  goToBooking(routeId : number) {
    this.router.navigate(['/tabs/booking/book-ticket'], {
      queryParams: {
        routeId: routeId 
      }
    });
    console.log("Route ID", routeId);
  }


  getDuration(startStr: string, endStr: string): string {
    const start = new Date(startStr);
    const end = new Date(endStr);
    const diffMs = end.getTime() - start.getTime();
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    let hours = Math.floor(diffMinutes / 60);
    let minutes = diffMinutes % 60;
    console.log("Duration", hours, minutes);
    const extraMinutes = 30 - (minutes % 30);
    if (extraMinutes < 30) {
      minutes += extraMinutes;
    }
    if (minutes >= 60) {
      hours += Math.floor(minutes / 60);
      minutes = minutes % 60;
    }
    
    
    return `${hours}h ${minutes}min`;
  }
  
  
  

  roundUpToNearest30Minutes(time: string): string {
    const date = new Date(time);
  
    const minutes = date.getMinutes();
    
    const extraMinutes = 30 - (minutes % 30); 
  
   
    date.setMinutes(date.getMinutes() + extraMinutes);
    date.setSeconds(0, 0);
  
    return date.toISOString();
  }

}
