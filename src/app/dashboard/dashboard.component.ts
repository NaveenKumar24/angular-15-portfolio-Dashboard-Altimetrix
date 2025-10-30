import { Component, OnInit } from '@angular/core';

interface Portfolio {
  title: string;
  value: number;
  description: string;
  color: string;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  portfolios: Portfolio[] = [];
  constructor() {}

  ngOnInit() {
    this.portfolios = [
      {
        title: 'Total Investment',
        value: 1250000,
        description: 'Total capital invested across all assets',
        color: '#42A5F5',
      },
      {
        title: 'Current Value',
        value: 1535000,
        description: 'Current portfolio market value',
        color: '#66BB6A',
      },
      {
        title: 'Overall Return',
        value: 23,
        description: 'Total ROI in percentage',
        color: '#FFA726',
      },
      {
        title: 'Risk Level',
        value: 3,
        description: 'Average risk score (1-5)',
        color: '#AB47BC',
      },
    ];
  }
}
