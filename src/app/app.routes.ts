import { Routes } from '@angular/router';
import { HerosComponent } from './heros/heros.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { HeroDetailsComponent } from './hero-details/hero-details.component';
export const routes: Routes = [
    {path:'heroes',component:HerosComponent},
    {path:'dashboard',component:DashboardComponent},
    {path:'detail/:id',component:HeroDetailsComponent},
    {path: "",redirectTo:'/dashboard',pathMatch:'full'}
];
