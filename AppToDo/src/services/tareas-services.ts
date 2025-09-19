import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ListaTareasResponse, OnlyResponse, TareaResponse } from '../types/Response';
import { Observable } from 'rxjs';
import { Tarea } from '../models/tarea';

@Injectable({
  providedIn: 'root'
})
export class TareasServices {
  private apiUrl: string;
  constructor(private http: HttpClient){
    this.apiUrl = 'api/tareas'
  }

  public obtenerTareas(): Observable<ListaTareasResponse> {
    return this.http.get<ListaTareasResponse>(`${this.apiUrl}`);
  }

  public guardaTarea(tarea: Tarea): Observable<TareaResponse> {
    return this.http.post<TareaResponse>(`${this.apiUrl}`, tarea);
  }

  public actualizaTarea(tarea: Tarea): Observable<TareaResponse | OnlyResponse> {
    return this.http.put<TareaResponse | OnlyResponse>(`${this.apiUrl}/${tarea.id}`, tarea);
  }

  public eliminaTarea(idTarea: number): Observable<OnlyResponse> {
    return this.http.delete<OnlyResponse>(`${this.apiUrl}/${idTarea}`);
  }
}
