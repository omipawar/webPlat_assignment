import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-products-page',
  templateUrl: './products-page.component.html',
  styleUrls: ['./products-page.component.css']
})
export class ProductsPageComponent implements OnInit {
  products: any[] = [];
  sortOrder = 'asc';
  constructor(private productService: ProductService) { }
  ngOnInit() { this.productService.getProducts().subscribe(p => this.products = p.products); }
  sort() { this.products.sort((a, b) => this.sortOrder === 'asc' ? a.price - b.price : b.price - a.price); }
}