import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-product2',
  templateUrl: './product2.component.html',
  styleUrls: ['./product2.component.scss']
})
export class Product2Component implements OnInit {
  isFormValid : boolean = false
  product_name2 : string = "Iphone"
  product_id2 : string = "124"

  

  ngOnInit() : void {
    setTimeout(() => {
      this.isFormValid=true
    }, 2000);
  }

}
