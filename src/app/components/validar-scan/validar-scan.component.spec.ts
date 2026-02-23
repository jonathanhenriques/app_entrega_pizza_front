import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidarScanComponent } from './validar-scan.component';

describe('ValidarScanComponent', () => {
  let component: ValidarScanComponent;
  let fixture: ComponentFixture<ValidarScanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValidarScanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValidarScanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
