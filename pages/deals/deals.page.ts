import { Component, OnInit } from '@angular/core';
import { DealsService } from '../../services/deals';
import { Browser } from '@capacitor/browser';
import { FavoritesService } from '../../services/favorites';
import { ToastController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-deals',
  standalone: false,
  templateUrl: './deals.page.html',
  styleUrls: ['./deals.page.scss']
})
export class DealsPage implements OnInit {

  deals: any[] = [];
  favorites: any[] = [];
  filteredDeals: any[] = [];
  constructor(
    private dealsService: DealsService,
    private favoritesService: FavoritesService,
    private toastController: ToastController,  
    private router: Router
  ) {}

  ngOnInit() {
  this.dealsService.getDeals().subscribe((data: any[]) => {
    this.deals = data;
    this.filteredDeals = data; 
  });

  this.loadFavorites();
}
filterDeals(event: any) {
  const text = event.target.value.toLowerCase();

  this.filteredDeals = this.deals.filter(deal => {
    return deal.title.toLowerCase().includes(text);
  });
}

  loadFavorites() {
    this.favorites = this.favoritesService.getFavorites();
  }

  async toggleFavorite(game: any, event: any) {
    const isFav = this.isFavorite(game.dealID);


    const button = event.currentTarget;
    button.classList.add('animate');

    setTimeout(() => {
      button.classList.remove('animate');
    }, 300);

  
    const audio = new Audio('assets/sounds/like.mp3');
    audio.play().catch(() => {});

    
    if (isFav) {
      this.favoritesService.removeFavorite(game.dealID);
      this.showToast('Eliminado de favoritos');
    } else {
      this.favoritesService.addFavorite(game);
      this.showToast('Agregado a favoritos');
    }

    this.loadFavorites();
  }

  async showToast(message: string) {
    const toast = await this.toastController.create({
      message,
      duration: 1500,
      position: 'bottom',
      color: 'dark'
    });

    await toast.present();
  }

  isFavorite(dealID: string): boolean {
    return this.favoritesService.isFavorite(dealID);
  }

  async openDeal(dealID: string) {
    await Browser.open({
      url: `https://www.cheapshark.com/redirect?dealID=${dealID}`
    });
  }
}