import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SelectSeatsPage } from './select-seats.page';

describe('SelectSeatsPage', () => {
  let component: SelectSeatsPage;
  let fixture: ComponentFixture<SelectSeatsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(SelectSeatsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
