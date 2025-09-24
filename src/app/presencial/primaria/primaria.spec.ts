import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Primaria } from './primaria';

describe('Primaria', () => {
  let component: Primaria;
  let fixture: ComponentFixture<Primaria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Primaria]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Primaria);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
