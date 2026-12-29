import { Component } from '@angular/core';
import { ChargingService } from '../charging.service';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})
export class ListComponent {
  // Service: liefert die Ladungen und die Summen
  constructor(public service: ChargingService) { }
}
