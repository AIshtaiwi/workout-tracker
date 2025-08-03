import { Component, Input } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-dashboard-tile',
  standalone: true,
  imports: [NgIf, NgFor],
  templateUrl: './dashboard-tile.component.html',
  styleUrls: ['./dashboard-tile.component.scss'],
})
export class DashboardTileComponent {
  @Input() title: string = 'Progress';
  @Input() sections: string[] = ['Strength','Cardio','Rest'];
  @Input() contents: Record<string, string> = {};

  selectedSection: string = 'Strength';

  ngOnInit() {
    this.selectedSection = this.sections[0];
  }

  selectSection(section: string) {
    this.selectedSection = section;
  }
}
