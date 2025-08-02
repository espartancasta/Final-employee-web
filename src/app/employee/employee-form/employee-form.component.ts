import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import {
  MatDialogModule,
  MatDialogRef,
  MAT_DIALOG_DATA
} from '@angular/material/dialog';

import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Employee } from '../employee';
import { EmployeeService } from '../employee.service';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    CommonModule,
    FormsModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './employee-form.html',
  styleUrls: ['./employee-form.css']
})
export class EmployeeFormComponent {
  readonly dialogRef = inject(MatDialogRef<EmployeeFormComponent>);
  data: Employee = inject(MAT_DIALOG_DATA);

  constructor(private employeeService: EmployeeService) {}
addOrEditEmployee(employee: Employee) {
  // Validación básica
  if (!employee.name?.trim() || !employee.email?.trim() || employee.salary == null) {
    alert('Por favor, completa todos los campos.');
    return;
  }

  if ('id' in employee && employee.id) {
    // es edición
    this.employeeService.updateEmployee(employee).subscribe({
      next: () => {
        console.log("Employee Updated Successfully");
        window.location.reload();
      },
      error: (err) => console.log(err)
    });
  } else {
    // es nuevo
    this.employeeService.createEmployee(employee).subscribe({
      next: () => {
        console.log("Employee Created Successfully");
        window.location.reload();
      },
      error: (err) => console.log(err)
    });
  } } }