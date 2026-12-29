import { Component } from '@angular/core';
import { ChargingService } from '../charging.service';
import { Charging } from '../charging';

@Component({
  selector: 'app-create',
  templateUrl: './create.component.html'
})
export class CreateComponent {

  charging: Charging = new Charging();

  constructor(private service: ChargingService) { }

  // Ladung speichern und Formular leeren
  create(): void {
    this.service.add(this.charging);
    this.charging = new Charging();
  }

  // Der Knopf ist nur aktiv, wenn alle Felder ausgefüllt sind
  get isFormValid(): boolean {
    if (!this.charging.date) return false;
    if (!this.charging.car || this.charging.car.length < 2) return false;
    if (!this.charging.kwh || this.charging.kwh <= 0) return false;
    if (!this.charging.price || this.charging.price <= 0) return false;
    return true;
  }
}
