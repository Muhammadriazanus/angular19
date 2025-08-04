import { createReducer, on, State } from "@ngrx/store";
import { Department } from "./module";
import { loadDepartment, loadDepartmentSuccess } from "./action";



export interface DepartmentState{
    departments: Department[];
    loading: boolean;
    error: string | null;
}

export const initialDepartmentState: DepartmentState = {
    departments: [],
    loading: false,
    error: null
};


export const departmentReducer = createReducer(
    initialDepartmentState,
    on(loadDepartment, state => ({
        ...state,
        loading : true,
    })),
    
    on(loadDepartmentSuccess, (state ,{departments})=>({
        ...state,
        departments,
        loading : false
    }))
)