import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Route } from '../models/route.models';
import { Bus } from '../models/bus.models';
import { Terminal } from '../models/terminal.models';
import { Seat } from '../models/seat.models';
import { SeatMap } from '../models/seat-map.model';
import { Ticket } from '../models/ticket.models';
import { PointService } from './point.service';
import { PointsHistory } from '../models/points-history.model';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  private baseApiUrl = environment.apiUrl;
  private routeApiUrl = `${this.baseApiUrl}/routes`;

  private routeId: number | undefined = undefined;

  getRouteId(): number | undefined {
    return this.routeId;

  }
  setRouteId(routeId: number) {
    this.routeId = routeId;
  }


  constructor(private http: HttpClient,
    private _pointService: PointService
  ) { }

  getFilterRouters(fromId: number, toId: number, date: string): Observable<Route[]> {
    const url = `${this.routeApiUrl}?from_terminal_id=${fromId}&to_terminal_id=${toId}&departure_time_like=${date}`;
    return this.http.get<Route[]>(url).pipe(
      catchError((error: HttpErrorResponse) => {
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

  getAllBuses(): Observable<Bus[]> {
    return this.http.get<Bus[]>(`${this.baseApiUrl}/buses`);
  }
  getRoutebyId(routeId: number): Observable<Route> {
    return this.http.get<Route>(`${this.baseApiUrl}/routes/${routeId}`);
  }


  getSeatmapByRouteId(routeId: number): Observable<SeatMap[]> {
    return this.http.get<SeatMap[]>(`${this.baseApiUrl}/seat_map?route_id=${routeId}`);
  }

  getBusById(busId: number): Observable<Bus> {
    return this.http.get<Bus>(`${this.baseApiUrl}/buses/${busId}`)
  }

  getTerminalById(terminalId: number): Observable<Terminal> {
    return this.http.get<Terminal>(`${this.baseApiUrl}/terminals/${terminalId}`)
  }

  getTicketById(ticketId: number) {
    return this.http.get<Ticket>(`${this.baseApiUrl}/tickets/${ticketId}`);
  }

  bookTicket(ticket: Ticket): Observable<Ticket> {
    return this.http.post<Ticket>(`${this.baseApiUrl}/tickets`, ticket)
  }

  updateSeatmap(seatmap: SeatMap | undefined): Observable<SeatMap> {
    return this.http.put<SeatMap>(`${this.baseApiUrl}/seat_map/${seatmap?.id}`, seatmap)
  }

  updateUserPoints(userId: number, earned: number, redeemed: number): Promise<void> {
    return this._pointService.updatedUserPoints(userId, earned, redeemed);
  }

 


}
