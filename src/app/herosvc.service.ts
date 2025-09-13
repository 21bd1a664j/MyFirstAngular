import { Injectable } from '@angular/core';
import { Hero,MyHeros } from './Hero';
import {Observable,of} from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class HerosvcService {

  constructor() { }
  // getHeros():Hero[]{
  //   return MyHeros;
  // }
  getHeros():Observable<Hero[]>{
    const heores=of(MyHeros);
    return heores;
  }
  getHero(id:Number):Observable<any>{
    var h=MyHeros.find(h=>h.id===id)!;
    return of(h);
  }
}
