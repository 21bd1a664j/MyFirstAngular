import { Component,Input,Output,EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Hero } from '../Hero';
import { RouterLink,ActivatedRoute} from "@angular/router";
import { Location } from '@angular/common';
import { HerosvcService } from '../herosvc.service';
import { MessageComponent } from '../message/message.component';
import { MessageService } from '../message.service';
@Component({
  selector: 'app-hero-details',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink,MessageComponent],
  templateUrl: './hero-details.component.html',
  styleUrl: './hero-details.component.css'
})
export class HeroDetailsComponent {
  @Input() myHero?:Hero
  @Input() flag:boolean=false;
  m:string="This is from hero details component";
  @Output() valueChange=new EventEmitter<Hero>();
  constructor(private route:ActivatedRoute,private msgService:MessageService,private heroService:HerosvcService,private location :Location){}
  // updateHero(){
  //   this.valueChange.emit(this.myHero);
  // }
  ngOnInit():void{
    this.getHero();
  }
  getHero():void{
    const id=Number(this.route.snapshot.paramMap.get('id'));
    this.heroService.getHero(id).subscribe(i=>this.myHero=i);
    this.msgService.addMessage("Get heros of hero detail component");
  }
  goBack():void{
    this.location.back();
  }
  UpdateHero():void{

  }
  getMessage():void{
    this.flag=true;
  }
}
