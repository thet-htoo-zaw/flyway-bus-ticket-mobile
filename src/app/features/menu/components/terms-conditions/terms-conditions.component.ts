import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-terms-conditions',
  templateUrl: './terms-conditions.component.html',
  styleUrls: ['./terms-conditions.component.scss'],
  imports:[SharedModule,CommonModule]
})
export class TermsConditionsComponent  implements OnInit {

  expandedSection: number | null = null;

  toggleSection(index: number) {
    this.expandedSection = this.expandedSection === index ? null : index;
  }

  terms = [
    {
      title: '1. Booking Conditions',
      points: [
        'Bookings must be made through official channels.',
        'Accurate passenger details are required.',
        'Confirmation is based on successful payment.'
      ]
    },
    {
      title: '2. Ticket Validity',
      points: [
        'Tickets are valid only for specified time and date.',
        'Expired tickets are not refundable.'
      ]
    },
    {
      title: '3. Cancellations and Refunds',
      points: [
        'Cancellations must be done before departure time.',
        'Refunds follow the Online Refund Policy.',
        'No-shows are not eligible for a refund.'
      ]
    },
    {
      title: '4. Passenger Responsibilities',
      points: [
        'Arrive at least 15 minutes before departure.',
        'Carry a valid ID and ticket.',
        'Respect travel rules and staff instructions.'
      ]
    },
    {
      title: '5. Liability',
      points: [
        'Flyway Bus Express is not liable for external delays.',
        'Lost items are passenger responsibility.'
      ]
    },
    {
      title: '6. Amendments',
      points: [
        'We may update terms at any time.',
        'Changes are posted on our official platforms.'
      ]
    }
  ];

  constructor() { }

  ngOnInit() {}

}
