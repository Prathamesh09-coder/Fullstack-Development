import { Component } from '@angular/core';
import { DataService } from '../data.service';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.html'
})
export class AboutComponent {

  message: string = "";

  constructor(private dataService: DataService) {
    this.message = this.dataService.getMessage();
  }
}