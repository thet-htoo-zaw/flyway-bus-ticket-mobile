import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Notification } from 'src/app/core/models/notification.model';
import { NotificationsService } from 'src/app/core/services/notifications.service';
import { ToastService } from 'src/app/core/services/toast.service';
import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.scss'],
  imports: [SharedModule, CommonModule]
})
export class NotificationsComponent implements OnInit {

  notifications: Notification[] = [];

  constructor(
    private _notificationService: NotificationsService,
    private _toastService: ToastService
  ) { }

  ngOnInit() {
    this.getNotifications();
  }

  getNotifications() {
    this._notificationService.getNotifications().subscribe((data) => {
      this.notifications = data.map(n => ({ ...n, isExpanded: false }));
    })
  }

  toggleExpand(notification: Notification) {
    notification.isExpanded = !notification.isExpanded;
  }

}
