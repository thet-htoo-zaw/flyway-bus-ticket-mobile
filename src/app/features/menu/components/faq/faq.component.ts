import { Component, OnInit } from '@angular/core';
import { SharedModule } from "../../../../shared/shared.module";
import { Faq } from 'src/app/core/models/faq.model';
import { FaqService } from 'src/app/core/services/faq.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ToastService } from 'src/app/core/services/toast.service';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  imports: [SharedModule, CommonModule],
  styleUrls: ['./faq.component.scss']
})
export class FaqComponent implements OnInit {

  faqs: Faq[] = [];

  constructor(
    private _faqService: FaqService,
    private _router: Router,
    private _toastService:ToastService
  ) { }

  ngOnInit() {
    this.getFaqs();
  }


  getFaqs() {
    this._faqService.getFaqs().subscribe({
      next: (data) => {
        this.faqs = data.map((faq) => ({ ...faq, showAnswer: false }));
      },
      error: () => {
        this._toastService.error('Failed to load FAQs. Please try again later.');
      }
    });
  }

  toggleAnswer(faq: Faq) {
    faq.showAnswer = !faq.showAnswer;
  }
  

  categories = [
    { name: 'Account', icon: 'person' },
    { name: 'Widgets', icon: 'apps' },
    { name: 'Pet', icon: 'paw' },
    { name: 'Garden', icon: 'leaf' },
    { name: 'Wallpaper', icon: 'image' },
    { name: 'Redemption', icon: 'gift' },
    { name: 'Other', icon: 'help-circle' },
    { name: 'Community', icon: 'people' }
  ];

  goToFeedBack(){
    this._router.navigate(['/menu/feedback']);
  }

}
