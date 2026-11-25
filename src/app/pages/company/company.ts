import { CompanyService } from '../../services/company.service';
import { OnInit } from '@angular/core';
import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AddCompany } from '../../add-company/add-company';
import {
  ColDef,
  GridApi,
  GridReadyEvent,
  QuickFilterModule,
  PaginationModule,
  ClientSideRowModelModule
} from 'ag-grid-community';
import {AgGridAngular} from 'ag-grid-angular';
import {FormsModule} from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Inject } from '@angular/core';
import { ConfrimDialog } from '../../confrim-dialog/confrim-dialog';
import { timeout } from 'rxjs';


@Component({
  selector: 'app-company',
  imports: [AgGridAngular,FormsModule],
  templateUrl: './company.html',
  styleUrl: './company.css',
})
export class  Company implements OnInit {
  private companyService = inject(CompanyService);
 
  ngOnInit(){
    console.log("Calling .Net Api");
    this.loadComponies();
  }
  editCompany(company:any){
   const dialogRef = this.dialog.open(AddCompany,{
    width:'90%',
    maxWidth:'600px',
    data:company
   });
   dialogRef.afterClosed().subscribe((result:any) =>{
    console.log("Call the get Api again");
    if(result === true){
      this.loadComponies();
    }
  });
  }
  loadComponies(){
    this.companyService.getCompanies().subscribe({next:(data:any)=>{
      console.log("Fresh Data from Api",data);
      this.rowData = [...data];
      this.gridApiActive?.setGridOption('rowData',this.rowData);
       console.log("Total companies:", this.rowData.length);
       console.log("Grid data updated successfully");
    },error:(error) =>{
      console.log("Error found in loading Companies",error);
    }})
  }
 

  
  searchText:any;
  private dialog = inject(MatDialog);
  // gridApiActive!: GridApi;
  gridApiActive:any
  modules = [  ClientSideRowModelModule,QuickFilterModule, PaginationModule];
  rowData:any []= [];

  openComapnyDialog(){
  const dialogRef =  this.dialog.open(AddCompany,{
      width:'90%',
      maxWidth:'600px',
      panelClass:'company-dialog'
    });
     dialogRef.afterClosed().subscribe((result:any)=>{
    if(result===true){
      this.toaster.success('Saved Successfully',"Company",{timeOut:3000,
        progressBar:false,positionClass:'toast-top-right'
      });
      this.loadComponies();
    }
  });
  }
  
    
  
  onGridReady1(params: GridReadyEvent) {
  this.gridApiActive = params.api;
  this.gridApiActive.setGridOption('rowData',this.rowData);
}     
 onFilterChangeBox(){
  this.gridApiActive.setGridOption('quickFilterText',this.searchText)
 }


columnDefs: ColDef[] = [
  { field: 'id', headerName: 'ID' },
  { field: 'companyName', headerName: 'Company Name' },
  { field: 'companyType', headerName: 'Type' },
  { field: 'companyContact', headerName: 'Phone' },
  { field: 'address', headerName: 'Address' },
  { field: 'saleOfficerName', headerName: 'Sale Officer Name' },
  { field: 'saleOfficerContact', headerName: 'Sale Officer Contact' },
  {
    headerName: 'Actions',
    cellRenderer: () => {
      return `
        <button class="btn btn-primary btn-sm edit-btn">Edit</button>
        <button class="btn btn-danger btn-sm delete-btn">Delete</button>
      `;
    },
    onCellClicked:(params) => {
       const target = params.event?.target as HTMLElement;
       if(target.closest('.edit-btn')){
         this.editCompany(params.data);
       }
       if(target.closest('.delete-btn')){
        this.openDeleteDialog(params.data);
       }
     
    }
  }
];
 private toaster = inject(ToastrService);

 openDeleteDialog(company:any){
  const dialogRef = this.dialog.open(ConfrimDialog,{
    width:'400px',
    data : company
  });
  dialogRef.afterClosed().subscribe(result=>{
    if(result===true){
      this.companyService.deleteCompany(company.id).subscribe({next:(response)=>{
        // console.log("Company deleted Successfully");
        this.toaster.success( `${company.companyName} deleted successfully`,'success');
         this.loadComponies();
        this.rowData = this.rowData.filter((item:any)=>item.id !== company.id
      );
      },
      error:(error)=>{
        // console.log('Delete Failled:',error);
        this.toaster.error('Unable to delete company','Error')
      }
    })
        console.log('Confirmed deletion of:', company.companyName);
    }
  })
 }
 

}
