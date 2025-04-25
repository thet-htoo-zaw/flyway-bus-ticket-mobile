import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-online-refund',
  templateUrl: './online-refund.component.html',
  styleUrls: ['./online-refund.component.scss'],
  imports: [SharedModule, CommonModule]
})
export class OnlineRefundComponent implements OnInit {
  refundPolicy = [
    {
      title: '1. Introduction',
      points: [
        'Flyway Bus Express is committed to protecting your personal data.',
        'This policy explains how we handle refund-related data online.',
        'It ensures transparency and security during refund transactions.'
      ]
    },
    {
      title: '2. Objectives',
      points: [
        'Provide clear information on how your data is collected and used.',
        'Ensure secure handling of refund data.',
        'Comply with legal and regulatory requirements.',
        'Maintain user trust in the refund process.'
      ]
    },
    {
      title: '3. Effectivity',
      points: [
        'This policy is effective from [Insert Date].',
        'It applies to all online refunds processed through our digital platforms.'
      ]
    },
    {
      title: '4. Scope',
      points: [
        'Covers all personal data collected during refund requests.',
        'Includes name, contact info, payment method, and reason for refund.',
        'Applies only to online transactions made directly through Flyway Bus Express platforms.'
      ]
    }
  ];

  constructor() { }

  ngOnInit() { }

}
