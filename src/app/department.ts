import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Department {
 constructor(private http: HttpClient) {}
 getDepartments(){
    return this.http.get<Department[]>('https://api.freeprojectapi.com/api/EmployeeApp/GetDepartments');
    }
 }

