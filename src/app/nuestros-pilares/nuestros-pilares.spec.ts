import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NuestrosPilares } from './nuestros-pilares';

describe('NuestrosPilares', () => {
  let component: NuestrosPilares;
  let fixture: ComponentFixture<NuestrosPilares>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NuestrosPilares]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NuestrosPilares);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
