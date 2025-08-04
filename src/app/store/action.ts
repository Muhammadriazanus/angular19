import { createAction, props } from "@ngrx/store";
import { Department } from "./module";

export const loadDepartment = createAction('[loadDepartment] Load Department');
// action to load departments successfully
export const loadDepartmentSuccess = createAction('[loadDepartment] Load Department Success',

    props<{ departments: Department[] }>()
)