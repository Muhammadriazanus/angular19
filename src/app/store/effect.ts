import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of } from 'rxjs';
// import { DepartmentServices } from './department.service';
// import * as DepartmentActions from './department.actions';
import { loadDepartment, loadDepartmentSuccess } from './action';
import { Department } from '../department';

@Injectable()
export class DepartmentEffects {
  private actions$ = inject(Actions);

  constructor(private departmentServices: Department) {}

  loadDepartments$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadDepartment),
      mergeMap(() =>
        this.departmentServices.getDepartments().pipe(
          map((departments: any) =>
            loadDepartmentSuccess({ departments })
          )
        )
      )
    )
  );
}
