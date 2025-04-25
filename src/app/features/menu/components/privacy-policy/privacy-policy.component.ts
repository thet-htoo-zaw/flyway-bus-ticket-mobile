import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-privacy-policy',
  templateUrl: './privacy-policy.component.html',
  styleUrls: ['./privacy-policy.component.scss'],
  imports: [SharedModule, CommonModule]
})
export class PrivacyPolicyComponent implements OnInit {

  expandedSection: number | null = null;

  policySections = [
    {
      title: '1. Information We Collect',
      content: 'We may collect your name, contact info, and travel details when you interact with our services.',
    },
    {
      title: '2. How We Use Your Information',
      content: 'Your information is used to confirm bookings, send notifications, and improve our services.',
    },
    {
      title: '3. Sharing of Information',
      content: 'We do not sell your information. We only share it with partners necessary for providing our services.',
    },
    {
      title: '4. Data Security',
      content: 'We implement security measures to protect your data from unauthorized access or disclosure.',
    },
    {
      title: '5. Your Rights',
      content: 'You can access, update, or request deletion of your personal information by contacting us.',
    },
    {
      title: '6. Policy Updates',
      content: 'We may update this policy from time to time. Please review it periodically.',
    },
    {
      title: '7. Contact Us',
      content: 'For any questions, contact us at support@flywaybus.com.',
    },
  ];

  toggleSection(index: number) {
    this.expandedSection = this.expandedSection === index ? null : index;
  }

  constructor() { }

  ngOnInit() { }

}
