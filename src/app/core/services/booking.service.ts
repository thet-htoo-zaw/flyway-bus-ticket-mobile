import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Route } from '../models/route.model';
import { SeatMap } from '../models/seat-map.model';
import { Bus } from '../models/bus.model';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  private baseApiUrl = environment.apiUrl;
  private routeApiUrl = `${this.baseApiUrl}/routes`;

  constructor(private http: HttpClient) { }

  getFilterRouters(fromId : number, toId: number, date: string) : Observable<Route[]> {
    const url = `${this.routeApiUrl}?from_terminal_id=${fromId}&to_terminal_id=${toId}&departure_time_like=${date}`;
    return this.http.get<Route[]>(url).pipe(
      catchError((error : HttpErrorResponse) => {
        console.error('Error fetching filtered routes:', error);
        throw throwError(() => new Error(error.message));
      }
    ));
  }

  checkSeatAvailability(routeId: number, requestedSeats: number): Observable<boolean> {
    return this.getSeatMapByRouteId(routeId).pipe(
      map(seatMaps => {
        const availableSeats = seatMaps.reduce((acc, seatMap) => acc + seatMap.available_seats, 0);
        return availableSeats >= requestedSeats;
      })
    );
  }

  getSeatMapByRouteId(routeId: number): Observable<SeatMap[]> {
    return this.http.get<SeatMap[]>(`${this.baseApiUrl}/seat_map?route_id=${routeId}`).pipe(
      catchError(error => {
        console.error('Error fetching seat map', error);
        return of([]);
      })
    );
  }

  getAllBuses() : Observable<Bus[]> {
    return this.http.get<Bus[]>(`${this.baseApiUrl}/buses`);
  }
  
}
