import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CharlasDigitales } from './charlas-digitales';

describe('CharlasDigitales', () => {
  let component: CharlasDigitales;
  let fixture: ComponentFixture<CharlasDigitales>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CharlasDigitales]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CharlasDigitales);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
