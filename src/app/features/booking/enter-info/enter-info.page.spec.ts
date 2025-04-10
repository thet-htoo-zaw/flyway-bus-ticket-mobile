import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EnterInfoPage } from './enter-info.page';

describe('EnterInfoPage', () => {
  let component: EnterInfoPage;
  let fixture: ComponentFixture<EnterInfoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(EnterInfoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
