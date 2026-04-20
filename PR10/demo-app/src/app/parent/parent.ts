import { Component } from '@angular/core';
import { ChildComponent } from '../child/child';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [ChildComponent],
  templateUrl: './parent.html'
})
export class ParentComponent {

  message = "Hello from Parent!";
  count = 0;

  increaseCount() {
    this.count++;
  }
}