import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Ticket } from '../models/ticket.models';
import { SeatMap } from '../models/seat-map.model';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  constructor(private http: HttpClient) { }

  private baseApiUrl = environment.apiUrl;

  private paymentToken = '';
  private ticketsData: Ticket[] = [];
  private SeatMapData?: SeatMap;
  private invoiceNumber: string = '';
  private totalAmount: number = 0;
  private ticketIds: (number | undefined)[] = []; 

  doPayment(amount: number, description: string, paymentMethod: string[], frontendReturnUrl: string, locale: string): Observable<any> {
    return this.http.post<any>(`https://flyway-payment-api-test.vercel.app/api/payment/`, { amount, description, paymentMethod, frontendReturnUrl, locale})
  }

  getPaymentStatus(paymentToken: any): Observable<any> {
    return this.http.post<any>(`https://flyway-payment-api-test.vercel.app/api/paymentStatus/`, { paymentToken })
  }

  saveInvoice(ticketId: (number | undefined)[], invoiceNumber: string): Observable<any> {
    return this.http.post<any>(`${this.baseApiUrl}/invoice`, { ticketId, invoiceNumber });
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

  setTotalAmount(totalAMount: number): void {
    this.totalAmount = totalAMount;
  }

  getTotalAmount(): number {
    return this.totalAmount;
  }

  cleatTotalAmount(): void {
    this.totalAmount = 0;
  }

  setTicketIds(ticketIds: (number | undefined)[]): void {
    this.ticketIds = ticketIds;
  }

  getTicketIds(): (number | undefined)[] {
    return this.ticketIds;
  }

  clearTicketIds(): void {
    this.ticketIds = [];
  }
}
