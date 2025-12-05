import { Component, OnInit, signal } from "@angular/core";
import { Product } from "../../models/Product";
import { ProductService } from "../../services/product";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.html',
  standalone: true,
  imports: [RouterModule, CommonModule],
  styleUrls: ['./product-list.css']
})
export class ProductListComponent implements OnInit {

  products = signal<Product[]>([]);  // signal for products
  isLoading = signal(true);          // signal for loading state

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.getAllProducts();
  }

  getAllProducts() {
    this.isLoading.set(true);
    this.productService.getProducts().subscribe({
      next: (data) => {
        console.log('Products from backend:', data);
        this.products.set(data);      // update signal
        this.isLoading.set(false);
      },
      error: (err) => {
        console.log(err);
        this.isLoading.set(false);
      }
    });
  }

  deleteProduct(id: number) {
    this.productService.deleteProduct(id).subscribe(() => {
      this.getAllProducts();
    });
  }
}
