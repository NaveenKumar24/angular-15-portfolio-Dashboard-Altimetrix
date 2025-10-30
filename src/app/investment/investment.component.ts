import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-investment',
  templateUrl: './investment.component.html',
  styleUrls: ['./investment.component.css'],
})
export class InvestmentComponent implements OnInit {
  investmentForm!: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {
    this.investmentForm = this.fb.group({
      assetType: [
        '',
        Validators.required,
        Validators.minLength(3),
        Validators.pattern(/^[a-zA-Z\s]+$/),
      ],
      quantity: [null, [Validators.required, Validators.min(1)]],
      purchasePrice: [null, [Validators.required, Validators.min(1)]],
      purchaseDate: ['', Validators.required],
    });
  }

  get f() {
    return this.investmentForm.controls;
  }

  onSubmit() {
    if (this.investmentForm.invalid) {
      this.investmentForm.markAllAsTouched();
      return;
    }
    this.submitted = true;
  }

  edit() {
    this.submitted = false;
  }

  resetForm() {
    this.investmentForm.reset();
    this.submitted = false;
  }

  ngOnInit() {}
}
