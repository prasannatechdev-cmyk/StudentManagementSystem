import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { Student } from './student/student';

export const routes: Routes = [

    { path:"login",component:Login},
    { path:"signup",component:Signup},
    { path:"student",component:Student},
    { path:"",redirectTo:"login",pathMatch:'full'}
];
