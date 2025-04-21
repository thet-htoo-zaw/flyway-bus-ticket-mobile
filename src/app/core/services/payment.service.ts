import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Ticket } from '../models/ticket.models';
import { Seatmap } from '../models/seatmap.models';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  constructor(private http: HttpClient) { }

  private baseApiUrl = environment.baseApiUrl;

  private paymentToken = '';
  private ticketsData: Ticket[] = [];
  private seatmapData?: Seatmap;
  private invoiceNumber: string = '';
  private totalAmount: number = 0;

  doPayment(amount: number, description: string, paymentMethod: string[], frontendReturnUrl: string, locale: string): Observable<any> {
    return this.http.post<any>(`https://music-app-api-test.vercel.app/api/payment/`, { amount, description, paymentMethod, frontendReturnUrl, locale})
  }

  getPaymentStatus(paymentToken: any): Observable<any> {
    return this.http.post<any>(`https://music-app-api-test.vercel.app/api/paymentStatus/`, { paymentToken })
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

  setSeatmapData(seatmap: Seatmap): void {
    this.seatmapData = seatmap;
  }

  getSeatmapData(): Seatmap | undefined {
    return this.seatmapData;
  }

  clearSeatmapData(): void {
    this.seatmapData = undefined;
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
}
