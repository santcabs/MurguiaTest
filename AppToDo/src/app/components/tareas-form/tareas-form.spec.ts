import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TareasForm } from './tareas-form';

describe('TareasForm', () => {
  let component: TareasForm;
  let fixture: ComponentFixture<TareasForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TareasForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TareasForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
