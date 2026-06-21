import { Component, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';

interface StatCard {
  label: string;
  icon: string;
  cssClass: string;
  value: () => number | string;
}

@Component({
  selector: 'app-dashboard',
  imports: [MatCardModule, MatGridListModule, MatIconModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  private readonly userCount = signal(120);
  private readonly productCount = signal(85);
  private readonly orderCount = signal(42);
  private readonly revenue = signal(52340);

  protected readonly stats: StatCard[] = [
    { label: 'Users',    icon: 'people',        cssClass: 'users',    value: () => this.userCount() },
    { label: 'Products', icon: 'inventory_2',   cssClass: 'products', value: () => this.productCount() },
    { label: 'Orders',   icon: 'shopping_cart', cssClass: 'orders',   value: () => this.orderCount() },
    { label: 'Revenue',  icon: 'show_chart',    cssClass: 'revenue',  value: () => `$${this.revenue().toLocaleString()}` },
  ];
}
