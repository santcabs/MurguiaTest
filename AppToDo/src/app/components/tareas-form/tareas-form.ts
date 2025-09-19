import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Tarea } from '../../../models/tarea';
import { TareasServices } from '../../../services/tareas-services';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { OnlyResponse, TareaResponse } from '../../../types/Response';

@Component({
  selector: 'app-tareas-form',
  imports: [
    ReactiveFormsModule,
    CommonModule
  ],
  templateUrl: './tareas-form.html',
  styleUrl: './tareas-form.scss'
})
export class TareasForm  implements OnInit{
  @Output() guardado: EventEmitter<Tarea> = new EventEmitter<Tarea>();
  @Input() tarea: Tarea | null = null;

  form!: FormGroup;

  constructor(
    private _tareasServices: TareasServices,
    private _formBuilder: FormBuilder
  ) {
  }

  ngOnInit(): void {
    this.form = this._formBuilder.group({
      descripcion: [this.tarea?.descripcion ?? '', Validators.required],
      importante: [this.tarea?.importante?? false]
    });
  }

  guardar():void {
    if( this.form.valid){
      const formvalue: Tarea = {
        id: this.tarea?.id ?? null,
        ...this.form.value
      }
      if(formvalue.id === null) {
        this._tareasServices.guardaTarea(formvalue).subscribe({
          next: (res: TareaResponse) => {
            alert(res.mensaje);
            this.guardado.emit();
          }
        })
      } else {
        this._tareasServices.actualizaTarea(formvalue).subscribe({
          next: (res: TareaResponse | OnlyResponse) => {
            alert(res.mensaje);
            this.guardado.emit();
          }
        })
      }
    }
  }

  cancelar(): void {
    this.guardado.emit();
  }
}
