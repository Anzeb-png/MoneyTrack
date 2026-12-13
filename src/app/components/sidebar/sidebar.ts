import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import {
  faHouse,
  faArrowRightArrowLeft,
  faChartColumn,
  faWallet,
  faGear
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, FontAwesomeModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {
  faHouse = faHouse;
  faArrowRightArrowLeft = faArrowRightArrowLeft;
  faChartColumn = faChartColumn;
  faWallet = faWallet;
  faGear = faGear;
}