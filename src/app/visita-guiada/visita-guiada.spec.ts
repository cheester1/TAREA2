import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VisitaGuiada } from './visita-guiada';

describe('VisitaGuiada', () => {
  let component: VisitaGuiada;
  let fixture: ComponentFixture<VisitaGuiada>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisitaGuiada]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VisitaGuiada);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
