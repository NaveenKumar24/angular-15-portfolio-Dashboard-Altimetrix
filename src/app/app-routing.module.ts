import { Routes, RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
// import { DashboardComponent } from './dashboard/dashboard.component';
// import { InvestmentComponent } from './investment/investment.component';

const appRoutes: Routes = [
  // { path: '', component: DashboardComponent },
  // { path: 'dashboard', component: DashboardComponent },
  // { path: 'invest', component: InvestmentComponent },
  {
    path: '',
    loadChildren: () =>
      import('./dashboard-new/dashboard-new.module').then(
        (m) => m.DashboardNewModule
      ),
  },
  {
    path: 'dashboard',
    loadChildren: () =>
      import('./dashboard-new/dashboard-new.module').then(
        (m) => m.DashboardNewModule
      ),
  },
  {
    path: 'investment',
    loadChildren: () =>
      import('./investment-new/investment-new.module').then(
        (m) => m.InvestmentNewModule
      ),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(appRoutes, { useHash: true })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
