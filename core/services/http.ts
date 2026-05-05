import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HttpService {

  private baseUrl = 'https://www.cheapshark.com/api/1.0';

  constructor(private http: HttpClient) {}

  getStores() {
    return this.http.get(`${this.baseUrl}/stores`);
  }

  getDeals(title: string) {
    return this.http.get(`${this.baseUrl}/deals?title=${title}`);
  }

  getTopDeals() {
    return this.http.get(`${this.baseUrl}/deals?pageSize=5`);
  }

  getGame(id: string) {
    return this.http.get(`${this.baseUrl}/games?id=${id}`);
  }
}