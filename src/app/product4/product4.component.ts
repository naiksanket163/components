import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-product4',
  templateUrl: './product4.component.html',
  styleUrls: ['./product4.component.scss']
})
export class Product4Component implements OnInit {
  isFormValid : boolean = false
  product_name4 : string = "Oppo"
  product_id4 : string = "126"

  ngOnInit(): void {
    setTimeout(() => {
      this.isFormValid=true
    }, 500);
  }

}
