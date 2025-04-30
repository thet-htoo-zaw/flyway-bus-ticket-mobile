import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { PointsHistory } from '../models/points-history.model';

@Injectable({
  providedIn: 'root'
})
export class PointshistoryService {

  private pointshistoryUrl = environment.apiUrl + '/pointshistory';

  constructor(private http: HttpClient) { }

  addPointsHistory(entries: PointsHistory[]): Promise<void> {
    const requests = entries.map(entry => {
      this.http.post(this.pointshistoryUrl, entry).toPromise()
    });
    return Promise.all(requests).then(() => { });
  }

  getUserPointsHistory(userid: number): Observable<PointsHistory[]> {
    return this.http.get<PointsHistory[]>(`${this.pointshistoryUrl}?user_id=${userid}&_sort=date&_order=desc`);
  }
}
