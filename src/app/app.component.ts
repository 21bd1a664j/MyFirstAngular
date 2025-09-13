import { Component } from '@angular/core';
import { RouterOutlet,RouterModule } from '@angular/router';
import {GreetComponent} from './greet/greet.component';
import { InterpolationComponent } from './interpolation/interpolation.component';
import { HerosComponent } from './heros/heros.component';
import { MessageComponent } from "./message/message.component";
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, GreetComponent,CommonModule, InterpolationComponent, HerosComponent, RouterModule, MessageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'MyFirstApp';
}
