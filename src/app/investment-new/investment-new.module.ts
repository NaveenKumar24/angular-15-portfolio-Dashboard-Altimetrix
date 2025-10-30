import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { InvestmentComponent } from '../investment/investment.component';

const routes: Routes = [{ path: '', component: InvestmentComponent }];

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule.forChild(routes),
  ],
  declarations: [InvestmentComponent],
})
export class InvestmentNewModule {}
