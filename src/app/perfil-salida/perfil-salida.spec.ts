import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PerfilSalida } from './perfil-salida';

describe('PerfilSalida', () => {
  let component: PerfilSalida;
  let fixture: ComponentFixture<PerfilSalida>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PerfilSalida]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PerfilSalida);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
