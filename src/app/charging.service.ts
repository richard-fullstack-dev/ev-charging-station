import { Injectable } from '@angular/core';
import { Charging } from './charging';

@Injectable({
  providedIn: 'root'
})
export class ChargingService {

  // Liste aller Ladungen
  chargings: Charging[] = [];

  constructor() {
    this.load();
  }

  // Laden: Daten aus dem localStorage lesen, sonst Beispieldaten anlegen
  private load(): void {
    let data = localStorage.getItem("charging_DB");
    if (data) {
      this.chargings = JSON.parse(data);
    } else {
      this.seed();
    }
  }

  // Speichern: Liste im localStorage ablegen
  private save(): void {
    localStorage.setItem("charging_DB", JSON.stringify(this.chargings));
  }

  // Beispieldaten für den ersten Start
  private seed(): void {
    this.chargings = [
      { date: "2026-12-28", car: "VW ID.4", kwh: 42, price: 10.5 },
      { date: "2026-12-22", car: "Skoda Enyaq", kwh: 35.5, price: 8.88 },
      { date: "2026-12-18", car: "VW ID.4", kwh: 28, price: 7 }
    ];
  }

  // Neue Ladung oben in die Liste
  add(charging: Charging): void {
    this.chargings.unshift(charging);
    this.save();
  }

  // Ladung aus der Liste löschen
  remove(index: number): void {
    this.chargings.splice(index, 1);
    this.save();
  }

  // Summe aller kWh
  get totalKwh(): number {
    let sum = 0;
    for (let i = 0; i < this.chargings.length; i++) {
      sum += this.chargings[i].kwh;
    }
    return sum;
  }

  // Summe aller Kosten
  get totalPrice(): number {
    let sum = 0;
    for (let i = 0; i < this.chargings.length; i++) {
      sum += this.chargings[i].price;
    }
    return sum;
  }
}
