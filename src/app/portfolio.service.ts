import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Investment {
  id: number;
  assetType: string;
  quantity: number;
  purchasePrice: number;
  date: string;
}

@Injectable()
export class PortfolioService {
  private investments$ = new BehaviorSubject<Investment[]>([
    {
      id: 1,
      assetType: 'Stock',
      quantity: 20,
      purchasePrice: 1500,
      date: '2025-09-10',
    },
    {
      id: 2,
      assetType: 'Bond',
      quantity: 10,
      purchasePrice: 5000,
      date: '2025-08-12',
    },
  ]);

  constructor() {}

  getInvestments(): Observable<Investment[]> {
    return this.investments$.asObservable();
  }

  addInvestment(investment: Investment) {
    const current = this.investments$.value;
    this.investments$.next([
      ...current,
      { ...investment, id: current.length + 1 },
    ]);
  }
}
