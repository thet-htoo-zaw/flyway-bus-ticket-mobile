import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-bus-stepper',
  templateUrl: './bus-stepper.component.html',
  styleUrls: ['./bus-stepper.component.scss'],
  standalone: false
})
export class BusStepperComponent {
  @Input() steps: string[] = ["SELECT_SEAT", "ENTER_INFO", "CHECKOUT"];
  @Input() currentStep = 0;
  @Output() stepChanged = new EventEmitter<number>();

  get progress(): number {
    return (this.currentStep / (this.steps.length - 1)) * 90;
  }

  nextStep() {
    if (this.currentStep < this.steps.length - 1) {
      this.currentStep++;
      this.stepChanged.emit(this.currentStep);
    }
  }

  prevStep() {
    if (this.currentStep > 0) {
      this.currentStep--;
      this.stepChanged.emit(this.currentStep);
    }
  }
}
