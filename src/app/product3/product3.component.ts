import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-product3',
  templateUrl: './product3.component.html',
  styleUrls: ['./product3.component.scss']
})
export class Product3Component implements OnInit {
  isFormValid :  boolean = false
  product_name3 : string = "Vivo"
  product_id3 : string = "125"
  

  ngOnInit(): void {
    setTimeout(() => {
      this.isFormValid=true
    }, 1000);
  }

}
