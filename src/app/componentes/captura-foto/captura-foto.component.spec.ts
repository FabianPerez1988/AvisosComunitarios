import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CapturaFotoComponent } from './captura-foto.component';

describe('CapturaFotoComponent', () => {
  let component: CapturaFotoComponent;
  let fixture: ComponentFixture<CapturaFotoComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CapturaFotoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
