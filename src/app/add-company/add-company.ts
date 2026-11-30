import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {MatDialogModule,MatDialogRef, MAT_DIALOG_DATA} from '@angular/material/dialog';
import { CompanyService } from '../services/company.service';
import { Company } from '../pages/company/company';
import { NgForm } from '@angular/forms';
@Component({
  selector: 'app-add-company',
  standalone:true,
  imports: [
     MatDialogModule,
     FormsModule
  ],
  templateUrl: './add-company.html',
  styleUrl: './add-company.css',
})
export class AddCompany {
  company = {
    companyName: "",
    companyType:"",
    address:"",
    companyContact:"",
    saleOfficerName:"",
    saleOfficerContact:""
  }
  ngOnInit(){
    if(this.data){
       this.company = {...this.data};
      
    }
  }
  constructor(private dialogRef:MatDialogRef<AddCompany>,private companyService:CompanyService)
  {}
  closeDialog(){
    this.dialogRef.close();
  }
  saveCompany(){
    if(this.data){
      this.companyService.updateCompany(this.data.id,this.company).subscribe({
        next:(response)=>{
          console.log("Update Success CallBack Runs" , response);
          console.log("Company Updated Successfully",response);
          this.dialogRef.close(true);
        },
        error:(error) =>  { 
          console.log('Update failed :' ,error.status);
          console.log("Backend erorr: " , error.error);
          console.log('Full Error',error.error);
        }
      });
    }else{
      this.companyService.createCompany(this.company).subscribe({
      next:(response)=>{
        console.log("Company added Successfully",response);
        this.dialogRef.close(true);
      }, 

      error: (error) => {
         console.log('Status:', error.status);
    console.log('Backend error details:', error.error);
    console.log('Company data sent:', this.company);
      }
    })
    }
    
  }
  data = inject(MAT_DIALOG_DATA,{optional:true})
}
