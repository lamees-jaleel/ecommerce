import { Component } from '@angular/core';
import { ProductCard } from "../spage/product-card/product-card";
import { ChangeDetectorRef } from '@angular/core';
import { ApiService } from '../api-service';

@Component({
  selector: 'app-products',
  imports: [ProductCard],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  data: any = [];

  constructor(private api: ApiService,private cdr: ChangeDetectorRef) {}


  ngOnInit() {
    this.api.getProducts().subscribe((res: any) => {
    this.data = res;
    this.cdr.detectChanges(); // Trigger change detection after data is updated
    });

  }


   /* {
      id: 1,
      name: 'Cakes',
      description: 'Description of Cakes',
      price: 10.99,
      imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSWjJthPRVcu-1OxaHX6XPTI3vhXNGtNa7VQ&s'
    },
    {
      id: 2,
      name: 'Chocolate Donut',
      description: 'Description of Chocolate Donut',
      price: 19.99,
      imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStIh-cqS6LsrlWeFRiWulZq4L3BqaIJg6BPA&s'
    },
    {
      id: 3,
      name: 'Cream bun',
      description: 'Description of Cream bun',
      price: 5.99,
      imageUrl: 'https://sallysbakingaddiction.com/wp-content/uploads/2020/06/breakfast-pastries-2.jpg'
    }
  ];  */

}