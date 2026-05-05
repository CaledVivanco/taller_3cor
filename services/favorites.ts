import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {

  private key = 'favorites';

  getFavorites(): any[] {
    return JSON.parse(localStorage.getItem(this.key) || '[]');
  }

  addFavorite(deal: any) {
    const favorites = this.getFavorites();

    const exists = favorites.find(f => f.dealID === deal.dealID);
    if (!exists) {
      favorites.push(deal);
      localStorage.setItem(this.key, JSON.stringify(favorites));
    }
  }

  removeFavorite(dealID: string) {
    let favorites = this.getFavorites();
    favorites = favorites.filter(f => f.dealID !== dealID);
    localStorage.setItem(this.key, JSON.stringify(favorites));
  }

  isFavorite(dealID: string): boolean {
    return this.getFavorites().some(f => f.dealID === dealID);
  }
}