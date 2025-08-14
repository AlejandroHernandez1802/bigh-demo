import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';

export interface Empleado {
  cedula: string;
  nombre: string;
  apellido: string;
  telefono: string;
  correo: string;
}

@Injectable({ providedIn: 'root' })
export class EmpleadosService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/api/empleados`;

  getAll(): Observable<Empleado[]> {
    return this.http.get<Empleado[]>(this.base, { withCredentials: true });
  }

  getByCedula(cedula: string): Observable<Empleado> {
    return this.http.get<Empleado>(`${this.base}/${encodeURIComponent(cedula)}`, { withCredentials: true });
  }

  create(e: Empleado): Observable<Empleado> {
    return this.http.post<Empleado>(this.base, e, { withCredentials: true });
  }

  update(cedula: string, e: Empleado): Observable<void> {
    return this.http.put<void>(`${this.base}/${encodeURIComponent(cedula)}`, e, { withCredentials: true });
  }

  delete(cedula: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/${encodeURIComponent(cedula)}`, { withCredentials: true });
  }
}
