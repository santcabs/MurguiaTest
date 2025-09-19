import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Tarea } from '../../../models/tarea';
import { CommonModule } from '@angular/common';
import { TareasServices } from '../../../services/tareas-services';
import { map } from 'rxjs';
import { ListaTareasResponse, OnlyResponse, TareaResponse } from '../../../types/Response';
import { TareasForm } from '../tareas-form/tareas-form';

@Component({
  selector: 'app-tareas',
  imports: [
    CommonModule,
    TareasForm
  ],
  templateUrl: './tareas.html',
  styleUrl: './tareas.scss'
})
export class Tareas implements OnInit {
  public tareas: Tarea[];
  public mostrarForm: boolean;
  public tareaEditable: Tarea | null;

  constructor(
    private _route: ActivatedRoute,
    private _tareasServices: TareasServices
  ) {
    this.tareas = [];
    this.mostrarForm = false;
    this.tareaEditable = null;
  }

  ngOnInit(): void {
    this.tareas = this._route.snapshot.data['tareas'];
  }

  public editar(tarea: Tarea): void {
    this.resetform();
    setTimeout(()=> {
      this.mostrarForm = true;
      this.tareaEditable = tarea;
    },100)
  }

  public importante(tarea: Tarea): void {
    tarea.importante = !tarea.importante;
    this._tareasServices.actualizaTarea(tarea).subscribe({
      next: (res: TareaResponse | OnlyResponse) => {
        alert(res.mensaje);
        this.cargarTareas();
      }
    });
  }

  public eliminar(id: number | undefined): void {
    this._tareasServices.eliminaTarea(id as number).subscribe({
      next: (res: OnlyResponse) => {
        alert(res.mensaje);
        this.cargarTareas();
      },
      error: (err) => {
        alert('error al eliminar la tarea');
      }
    })
  }
  
  public agregarNuevo(): void {
    this.resetform();
    setTimeout(()=> {
      this.mostrarForm = true;
      this.tareaEditable = null;
    },100)
  }

  public cargarTareas(): void {
    this.resetform();
    this._tareasServices.obtenerTareas().subscribe({
      next: (res: ListaTareasResponse) => {
        this.tareas = res.data as Tarea[];
      }
    })
  }

  private resetform(): void {
    this.mostrarForm = false;
    this.tareaEditable = null;
  }

}
