import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, of, retry, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Ticket } from '../models/ticket.model';
import { Bus } from '../models/bus.model';
import { Route } from '../models/route.model';
import { Terminal } from '../models/terminal.model';
import { ToastController } from '@ionic/angular';
import { ToastService } from './toast.service';

@Injectable({
  providedIn: 'root'
})
export class TrackingService {

  private _trackingUrl = environment.baseapiUrl + '/tickets';


  constructor(private http: HttpClient, private _toastService: ToastService) { }

  getTickets(): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(this._trackingUrl).pipe(
      retry(2),
      catchError(err => this._handleError(err))
    );
  }

  getTicketById(ticketId: number): Observable<Ticket> {
    return this.http.get<Ticket>(`${this._trackingUrl}/${ticketId}`).pipe(
      retry(2),
      catchError(err => this._handleError(err))
    )
  }

  getTicketByUserId(id: number): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(`${this._trackingUrl}?user_id=${id}`).pipe(
      retry(2),
      catchError(err => this._handleError(err))
    );
  }

  getBuses(): Observable<Bus[]> {
    return this.http.get<Bus[]>(`${environment.baseapiUrl}/buses`).pipe(
      retry(2),
      catchError(err => this._handleError(err))
    );
  }

  getBusById(busId: number): Observable<Bus> {
    return this.http.get<Bus>(`${environment.baseapiUrl}/buses/${busId}`).pipe(
      retry(2),
      catchError(err => this._handleError(err))
    );
  }

  getRoutes(): Observable<Route[]> {
    return this.http.get<Route[]>(`${environment.baseapiUrl}/routes`).pipe(
      retry(2),
      catchError(err => this._handleError(err))
    );
  }

  getRouteById(routeId: number): Observable<Route> {
    return this.http.get<Route>(`${environment.baseapiUrl}/routes/${routeId}`).pipe(
      retry(2),
      catchError(err => this._handleError(err))
    );
  }

  getTerminals(): Observable<Terminal[]> {
    return this.http.get<Terminal[]>(`${environment.baseapiUrl}/terminals`).pipe(
      retry(2),
      catchError(err => this._handleError(err))
    );
  }

  getTerminalId(terminalId: number): Observable<Terminal> {
    return this.http.get<Terminal>(`${environment.baseapiUrl}/terminals/${terminalId}`).pipe(
      retry(2),
      catchError(err => this._handleError(err))
    );
  }

  private _handleError(error: HttpErrorResponse) {
    let userMessage = 'Something went wrong. Please try again.';
    let logMessage = 'An unknown error occurred.';

    if (error.error instanceof ErrorEvent) {
      logMessage = `Client Error: ${error.error.message}`;
      userMessage = 'There was a problem on your device. Please try again.';
    } else {
      logMessage = `Server Error: Code ${error.status}, Message: ${error.message}`;

      switch (error.status) {
        case 0:
          userMessage = 'Unable to connect to Flyway Express. Please check your internet connection.';
          break;
        case 400:
          userMessage = 'Invalid request. Please check the details you entered.';
          break;
        case 401:
          userMessage = 'You are not authorized. Please log in again.';
          break;
        case 403:
          userMessage = 'Access denied. You do not have permission to do this.';
          break;
        case 404:
          userMessage = 'The requested resource was not found.';
          break;
        case 500:
          userMessage = 'Something broke on our end. We’re fixing it.';
          break;
        case 503:
          userMessage = 'Flyway Express is currently unavailable. Please try again later.';
          break;
        default:
          userMessage = 'Unexpected error occurred. Please try again.';
      }
    }
    console.error(logMessage, error);
    this._toastService.error(userMessage);

    return throwError(() => new Error(logMessage));
  }
}
