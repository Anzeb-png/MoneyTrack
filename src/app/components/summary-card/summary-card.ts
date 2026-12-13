import { Component, Input } from '@angular/core';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-summary-card',
  imports: [DecimalPipe],
  templateUrl: './summary-card.html',
  styleUrl: './summary-card.css'
})
export class SummaryCard {
  @Input() title = '';
  @Input() amount = 0;
  @Input() description = '';
  @Input() icon = '';
  @Input() valueClass = '';
}