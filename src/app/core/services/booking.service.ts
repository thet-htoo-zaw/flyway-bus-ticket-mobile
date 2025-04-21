import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Route } from '../models/route.models';
import { Seatmap } from '../models/seatmap.models';
import { Bus } from '../models/bus.models';
import { Terminal } from '../models/terminal.models';
import { Ticket } from '../models/ticket.models';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  private baseApiUrl = environment.baseApiUrl;

  constructor(private http: HttpClient) { }

  getRoutebyId(routeId: number): Observable<Route> {
    return this.http.get<Route>(`${this.baseApiUrl}/routes/${routeId}`);
  }

  getSeatmapByRouteId(routeId: number): Observable<Seatmap[]> {
    return this.http.get<Seatmap[]>(`${this.baseApiUrl}/seat_map?route_id=${routeId}`)
  }

  getBusById(busId: number): Observable<Bus> {
    return this.http.get<Bus>(`${this.baseApiUrl}/buses/${busId}`)
  }

  getTerminalById(terminalId: number): Observable<Terminal> {
    return this.http.get<Terminal>(`${this.baseApiUrl}/terminals/${terminalId}`)
  }

  getTicketById(ticketId:number) {
    return this.http.get<Ticket>(`${this.baseApiUrl}/tickets/${ticketId}`);
  }

  bookTicket(ticket: Ticket): Observable<Ticket> {
    return this.http.post<Ticket>(`${this.baseApiUrl}/tickets`, ticket)
  }

  updateSeatmap(seatmap?: Seatmap): Observable<Seatmap> {
    return this.http.put<Seatmap>(`${this.baseApiUrl}/seat_map/${seatmap?.id}`, seatmap)
  }
}