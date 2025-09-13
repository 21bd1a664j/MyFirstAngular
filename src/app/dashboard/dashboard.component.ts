import { Component } from '@angular/core';
import { Hero } from '../Hero';
import { HerosvcService } from '../herosvc.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  myheroes: Hero[]=[];
  selectedHero?:Hero;
  constructor(private heroSerivce:HerosvcService){}
  ngOnInit():void{
    this.getHeroes();
  }
  getHeroes():void{
    this.heroSerivce.getHeros().subscribe(i=>this.myheroes=i.slice(0,5));
  }
}
