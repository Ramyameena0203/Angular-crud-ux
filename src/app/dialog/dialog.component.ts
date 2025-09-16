import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-dialog',
  templateUrl: './dialog.component.html',
  styleUrls: ['./dialog.component.scss']
})
export class DialogComponent implements OnInit {

  public dropdownItems:string[] = ['Fruits', 'Vegitables' , 'Electronics']
  public freshnessList = ['Brand New', 'Second Hand', 'Old'];
  // creating from below code 1)
  productForm !: FormGroup;
  public actionBtn : string = "Save";

  constructor(private formBuilder : FormBuilder, private api: ApiService, private DialogRef : MatDialogRef<DialogComponent>, @Inject(MAT_DIALOG_DATA) public editData : any) { }

  ngOnInit(): void {
    // 2)2nd do this and before import all required things for creating forms, after this add in html <from></from> and fromControlName present below right as exact 
    this.productForm = this.formBuilder.group({
      productName : ['', Validators.required],
      category: ['', Validators.required],
      freshness: ['', Validators.required],
      price: ['', Validators.required],
      comment: ['', Validators.required],
      date: ['', Validators.required]
    });
    // console.log(this.editData)
    if(this.editData){
      this.actionBtn = "update";
      this.productForm.controls['productName'].setValue(this.editData.productName);
      this.productForm.controls['category'].setValue(this.editData.category);
      this.productForm.controls['freshness'].setValue(this.editData.freshness);
      this.productForm.controls['price'].setValue(this.editData.price);
      this.productForm.controls['comment'].setValue(this.editData.comment);
      this.productForm.controls['date'].setValue(this.editData.date);
    }
  }

  addProduct(){
    console.log(this.productForm.value)
    if(!this.editData){
      if(this.productForm.valid){
        this.api.postProduct(this.productForm.value)
          .subscribe({
            next:(res)=>{
              console.log("res",res);
              alert("Product added successfully");
              this.productForm.reset();
              this.DialogRef.close('save')
            },
            error:()=>{
              alert("Error while adding the product")
            }
          })
      }
    }else{
       this.updateProduct()
    }
  }

  updateProduct(){
    this.api.putProduct(this.productForm.value, this.editData.id)
    .subscribe({
      next:(res) =>{
        console.log("update?",res)
        alert("Product update Successfully");
        this.productForm.reset();
        this.DialogRef.close('update')
      },
      error:()=>{
        alert("Error While updating the Record!!")
      }
    })
  }
}

