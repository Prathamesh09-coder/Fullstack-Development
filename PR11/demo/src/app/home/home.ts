import { Component } from '@angular/core';
import { DataService } from '../data.service';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html'
})
export class HomeComponent {

  message: string = "";

  constructor(private dataService: DataService) {}

  updateMessage() {
    this.dataService.setMessage("Updated from Home Component!");
    this.message = this.dataService.getMessage();
  }
}