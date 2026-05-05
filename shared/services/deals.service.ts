import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class DealsService {

  private apiUrl = 'https://www.cheapshark.com/api/1.0/deals';

  constructor(private http: HttpClient) {}

  getDeals() {
    return this.http.get<any[]>(this.apiUrl);
  }
}