
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StatCard } from '../../components/stat-card/stat-card';

@Component({
  selector: 'app-statistics',
  imports: [StatCard, RouterLink],
  templateUrl: './statistics.html',
  styleUrl: './statistics.css'
})
export class Statistics {}
