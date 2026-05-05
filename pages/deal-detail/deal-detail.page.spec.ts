import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DealDetailPage } from './deal-detail.page';

describe('DealDetailPage', () => {
  let component: DealDetailPage;
  let fixture: ComponentFixture<DealDetailPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DealDetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
