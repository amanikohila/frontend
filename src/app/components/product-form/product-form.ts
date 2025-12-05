import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Product } from '../../models/Product';
import { ProductService } from '../../services/product';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.html',
  standalone: true,
  imports: [FormsModule , RouterModule],
  styleUrls: ['./product-form.css']
})
export class ProductFormComponent implements OnInit {

  product: Product = new Product();
  id!: number;
  isEdit = false;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];

    if (this.id) {
      this.isEdit = true;
      this.productService.getProduct(this.id).subscribe({
        next: (data) => this.product = data
      });
    }
  }

  saveProduct() {
    if (this.isEdit) {
      this.productService.updateProduct(this.id, this.product).subscribe(() => {
        this.router.navigate(['/products']);
      });
    } else {
      this.productService.addProduct(this.product).subscribe(() => {
        this.router.navigate(['/products']);
      });
    }
  }
}
