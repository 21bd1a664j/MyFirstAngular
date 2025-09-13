import { Component } from '@angular/core';
import { Input } from '@angular/core';
import { MessageService } from '../message.service';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-message',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './message.component.html',
  styleUrl: './message.component.css'
})
export class MessageComponent {
  msg:string[]=[];
  constructor(public msgService:MessageService){}
  
  clear():void{
    this.msgService.clearMessages();
  }
}
