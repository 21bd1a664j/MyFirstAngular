import { Component } from '@angular/core';
import {CommonModule} from "@angular/common";
import { HerosComponent } from '../heros/heros.component';
@Component({
  selector: 'app-interpolation',
  standalone: true,
  imports: [CommonModule,HerosComponent],
  templateUrl: './interpolation.component.html',
  styleUrl: './interpolation.component.css'
})
export class InterpolationComponent {
  public text:string="Hello";
  public caption:string="Click Me!";
  num: number=0;
  randomNums: number[]=[3,6,7,8,1,122,44,67,790];
  private count:number=0;
  getCurrentTime():any{
    return Date.now();
  }
}
