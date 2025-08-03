import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WorkoutSeederComponent } from './components/workout-seeder/workout-seeder.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, WorkoutSeederComponent],  // 👈 Add the seeder component here
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {}
