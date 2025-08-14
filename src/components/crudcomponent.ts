import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmpleadosService, Empleado } from '../app/services/employees.service';
import { FormsModule, NgForm } from '@angular/forms';

export interface Employee {
  cedula: string;
  nombre: string;
  apellido: string;
  telefono: string;
  correo: string;
}

@Component({
  selector: 'crud-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './crudcomponent.html',
  styleUrl: '../styles/crudcomponent.scss'
})

export class CrudComponent {
  protected readonly title = signal('bigh_demo');
  private api = inject(EmpleadosService);
  empleados = signal<Empleado[]>([]);
  error = signal<string | null>(null);
  loading = false;
  creating = false;
  updating = false;

  employee: Employee = {
    cedula: '',
    nombre: '',
    apellido: '',
    telefono: '',
    correo: ''
  };

  ngOnInit() { this.load(); }

  load() {
    this.api.getAll().subscribe({
      next: d => { this.empleados.set(d); this.error.set(null); },
      error: err => this.error.set(JSON.stringify(err.error ?? err.message))
    });
  }

  prepareCrate(){
    this.updating = false;
    this.creating = true;
  }

  createEmployee(emp: Employee, form: NgForm) {
    this.loading = true;
    this.api.create(emp).subscribe({
      next: (d) => {
        console.log('RESPUESTA == ', d);
        form.resetForm();     // limpia el formulario
        this.loading = false;
        this.load();          // recarga la lista si quieres
      },
      error: (err) => {
        console.log('ERROR == ', err);
        this.loading = false;
      }
    });
  }

  prepareUpdate(emp: Employee){
    this.creating = false;
    this.updating = true;
    this.employee.cedula = emp.cedula;
    this.employee.nombre = emp.nombre;
    this.employee.apellido = emp.apellido;
    this.employee.telefono = emp.telefono;
    this.employee.correo = emp.correo;
  }

  updateEmployee(emp: Employee, form: NgForm) {
    this.loading = true;
    this.api.update(emp.cedula, emp).subscribe({
      next: (d) => {
        console.log('RESPUESTA == ', d);
        form.resetForm();     // limpia el formulario
        this.loading = false;
        this.load();          // recarga la lista si quieres
      },
      error: (err) => {
        console.log('ERROR == ', err);
        this.loading = false;
      }
    });
  }

  deleteEmployee(emp: Employee) {
    this.creating = false;
    this.updating = false;
    this.loading = true;
    this.api.delete(emp.cedula).subscribe({
      next: (d) => {
        this.loading = false;
        this.load();          // recarga la lista si quieres
      },
      error: (err) => {
        console.log('ERROR == ', err);
        this.loading = false;
      }
    });
  }
}