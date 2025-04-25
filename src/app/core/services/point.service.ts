import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, switchMap } from 'rxjs';
import { environment } from 'src/environments/environment';
import { UserPoints } from '../models/user-points.models';


@Injectable({
  providedIn: 'root'
})
export class PointService {

  private pointUrl = environment.apiUrl + '/userpoints';

  constructor(private http: HttpClient) { }

  getUserPoints(userId: number): Observable<UserPoints | null> {
    return this.http.get<UserPoints[]>(`${this.pointUrl}?user_id=${userId}`).pipe(
      switchMap(points => points.length ? [points[0]] : [null])
    )
  }

  updatedUserPoints(userId: number, pointsEarned: number, pointsRedeemed: number): Promise<void> {
    return this.getUserPoints(userId).toPromise().then(userPoint => {
      if (userPoint) {

        const updated:Partial<UserPoints> = {
          total_points: userPoint.total_points + pointsEarned - pointsRedeemed,
          redeemed_points: userPoint.redeemed_points + pointsRedeemed
        }

        return this.http
          .patch(`${this.pointUrl}/${userPoint.id}`, updated)
          .toPromise()
          .then(() => { });
      } else {

        const newUserPoints: UserPoints = {
          user_id: userId,
          total_points: pointsEarned - pointsRedeemed,
          redeemed_points: pointsRedeemed
        }
        return this.http
          .post(`${this.pointUrl}`, newUserPoints)
          .toPromise()
          .then(() => { });
      }
    });
  }

}
