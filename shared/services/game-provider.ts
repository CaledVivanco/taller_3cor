import { Injectable } from '@angular/core';
import { HttpService } from '../../core/services/http';
@Injectable({
  providedIn: 'root'
})
export class GameProvider {

  constructor(private http: HttpService) {}

  searchDeals(query: string) {
    return this.http.getDeals(query);
  }

  getTopDeals() {
    return this.http.getTopDeals();
  }

  getStores() {
    return this.http.getStores();
  }
}