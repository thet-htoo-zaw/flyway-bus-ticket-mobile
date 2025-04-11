import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Ticket } from '../models/ticket.models';
import { SeatMap } from '../models/seat-map.model';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  constructor(private http: HttpClient) { }
  private paymentToken = '';
  private ticketsData: Ticket[] = [];
  private SeatMapData?: SeatMap;
  private invoiceNumber: string = '';

  doPayment(amount: number, description: string, paymentMethod: string[], frontendReturnUrl: string, locale: string): Observable<any> {
    return this.http.post<any>(`https://music-app-api-test.vercel.app/api/payment/`, { amount, description, paymentMethod, frontendReturnUrl, locale})
  }

  getPaymentStatus(paymentToken: any): Observable<any> {
    console.log('this is token in service', paymentToken);
    return this.http.post<any>(`https://music-app-api-test.vercel.app/api/paymentStatus/`, { paymentToken })
  }

  setPaymentToken(paymentToken: string): void {
    this.paymentToken = paymentToken;
  }

  getPaymentToken() {
    return this.paymentToken;
  }

  clearPaymentToken(): void {
    this.paymentToken = '';
  }

  setTicketsData(tickets: Ticket[]): void {
    this.ticketsData = tickets;
  }

  getTicketsData(): Ticket[] {
    return this.ticketsData;
  }

  clearTicketsData(): void {
    this.ticketsData = [];
  }

  setSeatmapData(SeatMap: SeatMap): void {
    this.SeatMapData = SeatMap;
  }

  getSeatmapData(): SeatMap | undefined {
    return this.SeatMapData;
  }

  clearSeatmapData(): void {
    this.SeatMapData = undefined;
  }

  setInvoiceNumber(invoiceNumber: string): void {
    this.invoiceNumber = invoiceNumber;
  }

  getInvoiceNumber(): string {
    return this.invoiceNumber;
  }

  clearInvoiceNumber(): void {
    this.invoiceNumber = '';
  }
}
