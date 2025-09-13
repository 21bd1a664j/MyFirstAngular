import { Component } from '@angular/core';
import { Hero,MyHeros } from '../Hero';
import {CommonModule} from "@angular/common"
import { HeroDetailsComponent } from '../hero-details/hero-details.component';
import { HerosvcService } from '../herosvc.service';
import { RouterLink } from "@angular/router";
import { MessageComponent } from '../message/message.component';
import { MessageService } from '../message.service';
import { throwError } from 'rxjs';
@Component({
  
  selector: 'app-heros',
  standalone: true,
  imports: [CommonModule, HeroDetailsComponent, RouterLink,MessageComponent],
  templateUrl: './heros.component.html',
  styleUrl: './heros.component.css'
})
export class HerosComponent {
  selectedHero?:Hero;
  
  // hero: Hero={
  //   id:1,
  //   name:"Windstorm"
  // }
  //heroArray:Hero[]=MyHeros;
  // onSelect(h:Hero){
  //   this.selectedHero=h;
  // }
  heroArray:Hero[]=[];
  constructor(private heroService:HerosvcService,private msgService:MessageService) {}
  ngOnInit(): void{
    this.GetHeros();
  }
  GetHeros(): void{
    this.heroService.getHeros().subscribe(i=>this.heroArray=i);
    try{
      this.msgService.addMessage("Get heros of heros component");
      //throw new Error("Something Failed");
    }
    catch(error:any){
      //console.log(`${error.name},${error.message},${error.stack}`);
      if(error instanceof Error){
        console.error("Name: ",error.name);
        console.error("Message: ",error.message);
        console.error("Stack: ",error.stack);
      }
      else{
        console.warn("Non-standard error thrown: ",error);
      }
      throw Error("Unable to process the request");
    }
  }
  onSelect(SelHero:Hero,index:number){
    this.selectedHero=SelHero;
  }
  updateHero(modifiedHero:Hero){
    this.heroArray.splice(modifiedHero.id-1,1,modifiedHero);
  }
  
}
