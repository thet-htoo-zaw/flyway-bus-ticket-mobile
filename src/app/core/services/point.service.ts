import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, switchMap } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Point } from '../models/point.model';

@Injectable({
  providedIn: 'root'
})
export class PointService {

  private pointUrl = environment.baseapiUrl + '/points';

  constructor(private http: HttpClient) { }

  getUserPoints(userId: number): Observable<Point | null> {
    return this.http.get<Point[]>(`${this.pointUrl}?user_id=${userId}`).pipe(
      switchMap(points => points.length ? [points[0]] : [null])
    )
  }

  updatedUserPoints(userId: number, newPoints: number): Promise<void> {
    return this.getUserPoints(userId).toPromise().then(userPoint => {
      if (userPoint) {
        return this.http
          .patch(`${this.pointUrl}/${userPoint.id}`, { points: newPoints })
          .toPromise()
          .then(() => { });
      } else {
        return this.http
          .post(`${this.pointUrl}`, { user_id: userId, points: newPoints })
          .toPromise()
          .then(() => { });
      }
    })
  }

}
