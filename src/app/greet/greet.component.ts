import { Component } from '@angular/core';
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-greet',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './greet.component.html',
  styleUrl: './greet.component.css'
})

export class GreetComponent {
  
  //name: string ="Ram";
  //greet(event:any){alert(event.target.innerHTML);}
  //OnDivClick(){alert('Div Clicked');}
  
  private name:string ="MyAngular";
  public address: string="";
  public city:string ="";
  public state:string="";
  public age:number=0;

  get userName():string{
    return this.name;
  }
  set userName(val:string){
    this.name=val;
  }
  greet():void{
    alert("Hello "+this.name+this.address);
  }
  onShow(event:any){
    alert(event.target.innerHTML);
  }
}
