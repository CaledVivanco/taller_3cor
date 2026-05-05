import { Component, OnInit } from '@angular/core';
import { Browser } from '@capacitor/browser';

@Component({
  selector: 'app-deal-detail',
  templateUrl: './deal-detail.page.html',
  standalone: false,
  styleUrls: ['./deal-detail.page.scss'],
})
export class DealDetailPage implements OnInit {

  deal: any;

  ngOnInit() {
    this.deal = history.state.deal;
  }

  async openDeal(dealID: string) {
    await Browser.open({
      url: `https://www.cheapshark.com/redirect?dealID=${dealID}`
    });
  }

  
  goBackIfNoData() {
    if (!this.deal) {
      window.history.back();
    }
  }
}