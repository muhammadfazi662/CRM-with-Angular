import { Component, inject, signal } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, AllCommunityModule,ModuleRegistry,GridApi,GridReadyEvent } from 'ag-grid-community';
import { CustomerForm } from '../../customer-form/customer-form';
import { MatDialog } from '@angular/material/dialog';




ModuleRegistry.registerModules([
  AllCommunityModule
]);
@Component({
  selector: 'app-customer',
  imports: [AgGridAngular],
  templateUrl: './customer.html',
  styleUrl: './customer.css',
})
export class Customer {
  private gridApi!:GridApi;
  searchText = "";
  onSearch(event:Event){
    const value = (event.target as HTMLInputElement).value;
    this.searchText = value;
  }
  ongridReady(params:GridReadyEvent){
    this.gridApi = params.api;
  }
  
  columnDefs:ColDef[] = [
    {field:"id",headerName:"ID"},
    {field:"customerName",headerName:"Customer Name"},
    {field:"customerContact",headerName:"Contact"},
    {field:"customerAddress",headerName:"Address"},
    {field:"Actions",headerName:"Actions",cellRenderer:() =>{
      return `   <button class="btn btn-sm btn-primary me-2"><i class="bi bi-pencil"></i> Edit </button>
        <button class="btn btn-sm btn-danger"> <i class="bi bi-trash-fill me-1"></i>Delete</button>`
    }}
  ]
 rowdata = [
  {
    id: 1,
    customerName: 'Ali',
    customerContact: '03001234567',
    customerAddress: 'Faisalabad'
  },
  {
    id: 2,
    customerName: 'Ahmed',
    customerContact: '03111234567',
    customerAddress: 'Lahore'
  },
  {
    id: 3,
    customerName: 'Usman',
    customerContact: '03021234567',
    customerAddress: 'Karachi'
  },
  {
    id: 4,
    customerName: 'Hassan',
    customerContact: '03031234567',
    customerAddress: 'Islamabad'
  },
  {
    id: 5,
    customerName: 'Bilal',
    customerContact: '03041234567',
    customerAddress: 'Multan'
  },
  {
    id: 6,
    customerName: 'Hamza',
    customerContact: '03051234567',
    customerAddress: 'Faisalabad'
  },
  {
    id: 7,
    customerName: 'Usama',
    customerContact: '03061234567',
    customerAddress: 'Lahore'
  },
  {
    id: 8,
    customerName: 'Zain',
    customerContact: '03071234567',
    customerAddress: 'Karachi'
  },
  {
    id: 9,
    customerName: 'Saad',
    customerContact: '03081234567',
    customerAddress: 'Multan'
  },
  {
    id: 10,
    customerName: 'Ahsan',
    customerContact: '03091234567',
    customerAddress: 'Islamabad'
  },
  {
    id: 11,
    customerName: 'Umar',
    customerContact: '03101234567',
    customerAddress: 'Faisalabad'
  },
  {
    id: 12,
    customerName: 'Daniyal',
    customerContact: '03121234567',
    customerAddress: 'Lahore'
  }
];
private dialog = inject(MatDialog);
openCustomerForm(){
  const customerFormDialog = this.dialog.open(CustomerForm,{
    width:'30%',
    panelClass:'customer-form'
  });
  customerFormDialog.afterClosed();
}
}
