import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product-api';
import { DummyJsonApi } from '../../services/dummy-json-api';

@Component({
  selector: 'app-products',
  imports: [RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {
  products?: Product[]
  private readonly dummyJsonApi: DummyJsonApi = inject(DummyJsonApi)    

  ngOnInit(){
    this.dummyJsonApi.getProducts().subscribe({
      next: data => {
        this.products = data.products
      },
      error: error => {
        console.log(error)
      }
    })
  }
}
