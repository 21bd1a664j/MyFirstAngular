import { Injectable,ErrorHandler } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class CustomerrorserviceService implements ErrorHandler {

  constructor() { }
  handleError(error: any): void {
    console.log("Global Error handled")
  }
}
