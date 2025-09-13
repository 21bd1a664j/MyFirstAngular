import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MessageService {
  Messages:string[]=[]
  constructor() { }
  addMessage(m:string):void{
    this.Messages.push(m);
  }
  clearMessages():void{
    this.Messages=[];
  }
}
