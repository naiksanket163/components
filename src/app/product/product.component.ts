import { Component, OnInit } from "@angular/core";





@Component({
    selector : 'app-product',
    templateUrl : './product.component.html',
    styleUrls : ['./product.component.scss']
})
export class ProductComponent implements OnInit{
    isFormValid : boolean = false
    product_name : string = "Samsung"
    product_id : string = "123"
    demohtml : string = `<p class="alert alert-info">I love <strong>Angular</strong></p>`
    imgSrc : string = `https://images.unsplash.com/photo-1766245205527-7de4de05e95f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1OHx8fGVufDB8fHx8fA%3D%3D`

    ngOnInit():void{
        setTimeout(() => {
            this.isFormValid = true
        }, 3000);
    }
}