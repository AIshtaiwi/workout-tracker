import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-workout-seeder',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './workout-seeder.component.html',
  styleUrls: ['./workout-seeder.component.scss']
})
export class WorkoutSeederComponent {
  constructor(private http: HttpClient) {}

  seedWorkouts() {
    this.http.post('http://localhost:8080/api/workouts/seed', {}).subscribe({
      next: () => alert('Workouts seeded successfully!'),
      error: (err) => alert('Seeding failed: ' + err.message),
    });
  }
}
