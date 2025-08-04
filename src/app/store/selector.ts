import { createFeatureSelector, createSelector } from "@ngrx/store";
import { DepartmentState } from "./reducer";


export const selectDepartmentService = createFeatureSelector<DepartmentState>('departments');

export const selectDepartmentState = createSelector(
    selectDepartmentService,
    state => state.departments
)
