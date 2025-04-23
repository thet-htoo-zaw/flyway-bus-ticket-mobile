import { DatePipe } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Route, Router } from '@angular/router';
import { IonContent } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';
import { Terminal } from 'src/app/core/models/terminal.models';
import { BookingService } from 'src/app/core/services/booking.service';
import { LanguageService } from 'src/app/core/services/language.service';
import { TerminalService } from 'src/app/core/services/terminal.service';

@Component({
  selector: 'app-booking',
  templateUrl: './booking.page.html',
  styleUrls: ['./booking.page.scss'],
  standalone: false
})
export class BookingPage implements OnInit {

  selectedLanguage!: string;


  cities: Terminal[] = [];
  component = "BookingPage";

  seats = 1;
  journeyForm!: FormGroup;

  today = new Date();
  @ViewChild('content', { static: false }) content!: IonContent;


  constructor(
    private router: Router,
    private formBuilder: FormBuilder,
    private bookingService: BookingService,
    private terminalService: TerminalService,
    private _languageService: LanguageService
  ) { }

  get filterToTerminals(): Terminal[] {
    const origin = this.journeyForm.get('origin')?.value;
    if (!origin) return this.cities;
    return this.cities.filter((terminal) => terminal.id !== origin);
  }

  get filterFromTerminals(): Terminal[] {
    const destination = this.journeyForm.get('destination')?.value;
    if (!destination) return this.cities;
    return this.cities.filter((terminal) => terminal.id !== destination);
  }

  ngOnInit() {
    this.selectedLanguage = this._languageService.getLanguage();
    this.initForm();
    
  }

  fetchRoutes() {
    this.terminalService.getAllTerminals().subscribe((data) => {
      this.cities = data;

    }, (error) => {
      console.error("Error fetching cities", error);
    });

  }

  initForm() {
    this.journeyForm = this.formBuilder.group({
      destination: ['', Validators.required],
      origin: ['', Validators.required],
      departureDate: [new Date(), [Validators.required, this.validDate]],
      seatNumber: [1, [Validators.required, this.seatLimit]]
    });
  }


  seatLimit(control: any) {
    const seatNumber = control.value;
    return seatNumber && seatNumber > 30 ? { seatLimit: true } : null;
  }


  onPopularDestinationSelected(event: any) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    this.journeyForm.patchValue({
      origin: event.origin,
      destination: event.destination,
      departureDate: tomorrow
    });
    setTimeout(() => {
      this.content.scrollToTop(500);
    }, 100);

  }




  submit() {
    if (this.journeyForm.invalid) {
      return;
    }

    const date = new Date(this.journeyForm.value.departureDate);

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    const formatted = `${year}-${month}-${day}`;
    const queryParams = {
      origin: this.journeyForm.value.origin,
      destination: this.journeyForm.value.destination,
      departureDate: formatted,
      seatNumber: this.journeyForm.value.seatNumber
    };
    this.router.navigate(['/tabs/booking/search-result'], { queryParams });
  }



  validDate(control: any) {
    if (!control.value) return null;
    const journeyDate = new Date(control.value);
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);
    return journeyDate.getTime() < currentDate.getTime() ? { oldDate: true } : null;
  }

  // validJourney(formGroup: FormGroup) {
  //   const origin = formGroup.controls['origin'].value;
  //   const destination = formGroup.controls['destination'].value;
  //   if (origin && destination && origin === destination) {
  //     formGroup.controls['destination'].setErrors({ invalidJourney: true });
  //   } else {
  //     formGroup.controls['destination'].setErrors(null);
  //   }
  // }


  reverseRoute() {
    const origin = this.journeyForm.get('origin')?.value;
    const destination = this.journeyForm.get('destination')?.value;
  
    this.journeyForm.patchValue({
      origin: destination,
      destination: origin
    });
  }
  

  increaseSeat() {
    let currentValue = this.journeyForm.get('seatNumber')?.value || 1;
    if (currentValue < 30) {
      this.journeyForm.patchValue({ seatNumber: currentValue + 1 });
    }
  }

  decreaseSeat() {
    let currentValue = this.journeyForm.get('seatNumber')?.value || 1;
    if (currentValue > 1) {
      this.journeyForm.patchValue({ seatNumber: currentValue - 1 });
    }
  }




}
