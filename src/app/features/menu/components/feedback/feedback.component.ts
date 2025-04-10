import { Component, OnInit } from '@angular/core';
import { Feedback } from 'src/app/core/models/feedback.model';
import { FeedbackService } from 'src/app/core/services/feedback.service';
import { IonHeader, IonToolbar } from "@ionic/angular/standalone";
import { SharedModule } from "../../../../shared/shared.module";
import { ToolbarHeaderComponent } from "../../../../shared/components/toolbar-header/toolbar-header.component";
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastService } from 'src/app/core/services/toast.service';

@Component({
  selector: 'app-feedback',
  templateUrl: './feedback.component.html',
  imports: [SharedModule, CommonModule, ReactiveFormsModule, FormsModule],
  styleUrls: ['./feedback.component.scss'],
})
export class FeedbackComponent implements OnInit {

  feedback: Feedback = {
    id: 0,
    issueTypes: [],
    message: '',
    email: ''
  };

  selectedIssue: string = '';
  maxIssues = 1;

  constructor(
    private _feedbackService: FeedbackService,
    private _toastService: ToastService,
  ) { }

  ngOnInit() { }

  selectIssue(issue: string) {
    if (this.feedback.issueTypes.includes(issue)) {
      this.feedback.issueTypes = this.feedback.issueTypes.filter(i => i !== issue);
    } else {
      if (this.feedback.issueTypes.length < this.maxIssues) {
        this.feedback.issueTypes.push(issue);
      } else {
        this.feedback.issueTypes[0] = issue;
      }
    }
  }

  submit() {
    if (!this.feedback.issueTypes.length || !this.feedback.message || !this.feedback.email) {
      this._toastService.error('Please fill in all required fields.');
      return;
    }

    this._feedbackService.submitFeedback(this.feedback).subscribe({
      next: () => {
        this._toastService.success('Feedback submitted successfully!');
        this.feedback = { id: 0, issueTypes: [], message: '', email: '' };
      },
      error: () => {
        this._toastService.error('Failed to submit feedback. Please try again.');
      }
    });
  }

}
