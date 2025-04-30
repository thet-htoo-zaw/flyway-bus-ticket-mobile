import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Observable, of } from 'rxjs';
import { PointsHistory } from 'src/app/core/models/points-history.model';
import { AuthService } from 'src/app/core/services/auth.service';
import { PointService } from 'src/app/core/services/point.service';
import { PointshistoryService } from 'src/app/core/services/pointshistory.service';
import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-points-history',
  templateUrl: './points-history.component.html',
  styleUrls: ['./points-history.component.scss'],
  imports: [SharedModule, CommonModule, FormsModule]
})
export class PointsHistoryComponent implements OnInit {

  currentUserId: number | undefined = 0;
  pointBalance: number = 0;
  pointsHistory: PointsHistory[] = [];
  groupedHistory !: Observable<Map<string, PointsHistory[]>>;
  searchText: string = '';


  constructor(
    private _authService: AuthService,
    private _pointService: PointService,
    private _pointshistoryService: PointshistoryService
  ) {
    this.currentUserId = this._authService.getCurrentUser()?.id;
  }


  ngOnInit() {
    if (this.currentUserId) {
      this.loadUserPoints();
      this.loadPointsHistory();
    }
  }

  loadUserPoints() {
    this._pointService.getUserPoints(this.currentUserId!).subscribe(res => {
      if (res) {
        this.pointBalance = res.total_points;
      };
    });
  }

  loadPointsHistory() {
    this._pointshistoryService.getUserPointsHistory(this.currentUserId!).subscribe(res => {
      this.pointsHistory = res;
      this.groupedHistory = this.groupByDate(this.pointsHistory);
    })
  }
  groupByDate(history: PointsHistory[]): Observable<Map<string, PointsHistory[]>> {
    const grouped = new Map<string, PointsHistory[]>();

    history.forEach(item => {
      const date = new Date(item.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
      if (!grouped.has(date)) {
        grouped.set(date, []);
      }
      grouped.get(date)!.push(item);
    });
    return of(grouped);
  }

  abs(value:number):number{
    return Math.abs(value);
  }

}
