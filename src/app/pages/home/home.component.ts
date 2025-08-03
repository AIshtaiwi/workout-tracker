import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardTileComponent } from '../../components/dashboard-tile/dashboard-tile.component';

type Tile = {
  title: string;
  sections: string[];
  contents: Record<string, string>;
};

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, DashboardTileComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {
  tileData: Tile[] = [
    {
      title: 'Add workouts',
      sections: ['Test tile'],
      contents: {
        'Test tile': 'Add them',
        'Week 1': '',
        'Week 2': '',
        'Week 3': ''
      }
    },
    {
      title: 'Workout Progress',
      sections: ['Week 1', 'Week 2', 'Week 3'],
      contents: {
        'Test tile': '',
        'Week 1': 'Push',
        'Week 2': 'Pull',
        'Week 3': 'Legs'
      }
    }
  ];
}
