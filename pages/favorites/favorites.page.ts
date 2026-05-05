import { Component, OnInit } from '@angular/core';
import { FavoritesService } from '../../services/favorites';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.page.html',
  standalone: false,
  styleUrls: ['./favorites.page.scss'],
})
export class FavoritesPage implements OnInit {

  favorites: any[] = [];

  constructor(private favoritesService: FavoritesService) {}

  ngOnInit() {
    this.loadFavorites();
  }

  ionViewWillEnter() {
    this.loadFavorites(); 
  }

  loadFavorites() {
    this.favorites = this.favoritesService.getFavorites() || [];
  }

  removeFavorite(dealID: string, event?: any) {

  
    if (event) {
      const button = event.currentTarget;
      button.classList.add('animate');

      setTimeout(() => {
        button.classList.remove('animate');
      }, 200);
    }

    
    this.favoritesService.removeFavorite(dealID);

    
    this.loadFavorites();
  }
}