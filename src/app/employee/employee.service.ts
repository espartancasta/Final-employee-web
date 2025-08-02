import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from './employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private baseUrl: string = '/api/v1/employees';

  constructor(private _httpClient: HttpClient) {}

  fetchAllEmployees(): Observable<Employee[]> {
    return this._httpClient.get<Employee[]>(this.baseUrl);
  }

  createEmployee(data: Employee): Observable<Employee> {
    return this._httpClient.post<Employee>(this.baseUrl, data);
  }

  updateEmployee(data: Employee): Observable<Employee> {
    return this._httpClient.put<Employee>(`${this.baseUrl}/${data.id}`, data);
  }

  deleteEmployee(id: number): Observable<void> {
    return this._httpClient.delete<void>(`${this.baseUrl}/${id}`);
  }
}
