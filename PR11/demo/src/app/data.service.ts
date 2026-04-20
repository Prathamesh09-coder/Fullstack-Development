import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  message = "Hello from Service!";

  setMessage(msg: string) {
    this.message = msg;
  }

  getMessage() {
    return this.message;
  }
}