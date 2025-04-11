import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Terminal } from '../models/terminal.models';

@Injectable({
  providedIn: 'root'
})
export class TerminalService {

  private baseApiUrl = environment.apiUrl;
  private terminalApiUrl = `${this.baseApiUrl}/terminals`;

  constructor(private http: HttpClient) { }

  getAllTerminals() {
    return this.http.get<Terminal[]>(this.terminalApiUrl);
  }

}
