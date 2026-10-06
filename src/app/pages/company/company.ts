import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AddCompany } from '../../add-company/add-company';
import {
  ColDef,
  GridApi,
  GridReadyEvent,
  QuickFilterModule,
   PaginationModule
} from 'ag-grid-community';
import {AgGridAngular} from 'ag-grid-angular';
import {FormsModule} from '@angular/forms'


@Component({
  selector: 'app-company',
  imports: [AgGridAngular,FormsModule],
  templateUrl: './company.html',
  styleUrl: './company.css',
})
export class Company {
  searchText:any;
  private dialog = inject(MatDialog);
  // gridApiActive!: GridApi;
  gridApiActive:any
  modules = [QuickFilterModule, PaginationModule];
  rowData:any

  openComapnyDialog(){
    this.dialog.open(AddCompany,{
      width:'90%',
      maxWidth:'600px',
      panelClass:'company-dialog'
    });
  }
 onGridReady1(params:GridReadyEvent){
  this.gridApiActive = params.api
  this.rowData = [
  {
    id: 1,
    companyName: 'ABC Traders',
    type: 'Pesticide',
    phone: '03001234567',
    address: 'Faisalabad',
    saleofficername: 'Shabir Ahmed',
    saleoffiercontact: '03007010239'
  },
  {
    id: 2,
    companyName: 'Green Seeds',
    type: 'Seed',
    phone: '03111234567',
    address: 'Lahore',
    saleofficername: 'Rana Shahid',
    saleoffiercontact: '03008476116'
  },
  {
    id: 3,
    companyName: 'Kissan Agro Chemicals',
    type: 'Fertilizer',
    phone: '03217654321',
    address: 'Multan',
    saleofficername: 'Muhammad Asif',
    saleoffiercontact: '03336152437'
  },
  {
    id: 4,
    companyName: 'Pak Seed Corporation',
    type: 'Seed',
    phone: '03339876543',
    address: 'Sargodha',
    saleofficername: 'Tariq Mahmood',
    saleoffiercontact: '03014567890'
  },
  {
    id: 5,
    companyName: 'Crop Care Solutions',
    type: 'Pesticide',
    phone: '03454567891',
    address: 'Sahiwal',
    saleofficername: 'Zahid Iqbal',
    saleoffiercontact: '03229876543'
  },
  {
    id: 6,
    companyName: 'Al-Makkah Fertilizer',
    type: 'Fertilizer',
    phone: '03009871234',
    address: 'Khanewal',
    saleofficername: 'Sajid Mehmood',
    saleoffiercontact: '03123456789'
  },
  {
    id: 7,
    companyName: 'Delta Agro Tech',
    type: 'Pesticide',
    phone: '03158765432',
    address: 'Rahim Yar Khan',
    saleofficername: 'Bilal Hussain',
    saleoffiercontact: '03456789012'
  },
  {
    id: 8,
    companyName: 'Zamin Organic Farms',
    type: 'Seed',
    phone: '03221239876',
    address: 'Bhalwal',
    saleofficername: 'Amjad Ali',
    saleoffiercontact: '03005432109'
  },
  {
    id: 9,
    companyName: 'Star Crop Protection',
    type: 'Pesticide',
    phone: '03348761234',
    address: 'Vehari',
    saleofficername: 'Noman Yousaf',
    saleoffiercontact: '03117654321'
  },
  {
    id: 10,
    companyName: 'Indus Agri Services',
    type: 'Fertilizer',
    phone: '03023456789',
    address: 'Bahawalpur',
    saleofficername: 'Faisal Nadeem',
    saleoffiercontact: '03341234567'
  },
  {
    id: 11,
    companyName: 'National Seed House',
    type: 'Seed',
    phone: '03461234567',
    address: 'Gujranwala',
    saleofficername: 'Rizwan Ghani',
    saleoffiercontact: '03219876543'
  },
  {
    id: 12,
    companyName: 'GrowMore Chemicals',
    type: 'Pesticide',
    phone: '03017654321',
    address: 'Jhang',
    saleofficername: 'Imran Khan',
    saleoffiercontact: '03038765432'
  },
  {
    id: 13,
    companyName: 'Punjab Fertilizer Co',
    type: 'Fertilizer',
    phone: '03139876543',
    address: 'Sheikhupura',
    saleofficername: 'Usman Tariq',
    saleoffiercontact: '03451234567'
  },
  {
    id: 14,
    companyName: 'Super Crop Hybrid',
    type: 'Seed',
    phone: '03244567890',
    address: 'Okara',
    saleofficername: 'Waseem Akram',
    saleoffiercontact: '03004567890'
  },
  {
    id: 15,
    companyName: 'Agro Shield Pakistan',
    type: 'Pesticide',
    phone: '03367654321',
    address: 'Chiniot',
    saleofficername: 'Kamran Shah',
    saleoffiercontact: '03157654321'
  },
  {
    id: 16,
    companyName: 'Zarri Khana Traders',
    type: 'Fertilizer',
    phone: '03051234567',
    address: 'Toba Tek Singh',
    saleofficername: 'Asghar Ali',
    saleoffiercontact: '03223456789'
  },
  {
    id: 17,
    companyName: 'Pioneer Agri Genetics',
    type: 'Seed',
    phone: '03169876543',
    address: 'Pakpattan',
    saleofficername: 'Rashid Minhas',
    saleoffiercontact: '03338765432'
  },
  {
    id: 18,
    companyName: 'Apex Crop Sciences',
    type: 'Pesticide',
    phone: '03204567890',
    address: 'Burewala',
    saleofficername: 'Yasir Arafat',
    saleoffiercontact: '03011234567'
  },
  {
    id: 19,
    companyName: 'Green Gold Phosphates',
    type: 'Fertilizer',
    phone: '03317654321',
    address: 'Lodhran',
    saleofficername: 'Farhan Saeed',
    saleoffiercontact: '03467654321'
  },
  {
    id: 20,
    companyName: 'Target Seed Growers',
    type: 'Seed',
    phone: '03471234567',
    address: 'Kasur',
    saleofficername: 'Mudassir Nazar',
    saleoffiercontact: '03029876543'
  },
  {
    id: 21,
    companyName: 'Bio Guard Chemicals',
    type: 'Pesticide',
    phone: '03039876543',
    address: 'Muzaffargarh',
    saleofficername: 'Shahzad Anwar',
    saleoffiercontact: '03131234567'
  },
  {
    id: 22,
    companyName: 'Fertile Soil Enterprise',
    type: 'Fertilizer',
    phone: '03144567890',
    address: 'Layyah',
    saleofficername: 'Nadeem Abbas',
    saleoffiercontact: '03247654321'
  },
  {
    id: 23,
    companyName: 'Sun Crop Seeds',
    type: 'Seed',
    phone: '03257654321',
    address: 'Dera Ghazi Khan',
    saleofficername: 'Kashif Mahmood',
    saleoffiercontact: '03351234567'
  },
  {
    id: 24,
    companyName: 'Eco Pest Control',
    type: 'Pesticide',
    phone: '03351234567',
    address: 'Mianwali',
    saleofficername: 'Mubashir Hassan',
    saleoffiercontact: '03049876543'
  },
  {
    id: 25,
    companyName: 'Kore Agri Chemicals',
    type: 'Fertilizer',
    phone: '03489876543',
    address: 'Bhakkar',
    saleofficername: 'Akram Khan',
    saleoffiercontact: '03164567890'
  },
  {
    id: 26,
    companyName: 'Supreme Seed Co',
    type: 'Seed',
    phone: '03044567890',
    address: 'Hafizabad',
    saleofficername: 'Nasir Jamshed',
    saleoffiercontact: '03267654321'
  },
  {
    id: 27,
    companyName: 'United Pesticides',
    type: 'Pesticide',
    phone: '03177654321',
    address: 'Mandi Bahauddin',
    saleofficername: 'Zaheer Abbas',
    saleoffiercontact: '03361234567'
  },
  {
    id: 28,
    companyName: 'Crescent Urea Traders',
    type: 'Fertilizer',
    phone: '03261234567',
    address: 'Sialkot',
    saleofficername: 'Babar Azam',
    saleoffiercontact: '03059876543'
  },
  {
    id: 29,
    companyName: 'Pure Line Genetics',
    type: 'Seed',
    phone: '03379876543',
    address: 'Nankana Sahib',
    saleofficername: 'Haris Rauf',
    saleoffiercontact: '03174567890'
  },
  {
    id: 30,
    companyName: 'Safe Crop Dynamics',
    type: 'Pesticide',
    phone: '03494567890',
    address: 'Narowal',
    saleofficername: 'Shaheen Shah',
    saleoffiercontact: '03277654321'
  },
  {
    id: 31,
    companyName: 'Standard Fertilizers',
    type: 'Fertilizer',
    phone: '03067654321',
    address: 'Attock',
    saleofficername: 'Shadab Khan',
    saleoffiercontact: '03371234567'
  },
  {
    id: 32,
    companyName: 'Vitality Seed Hub',
    type: 'Seed',
    phone: '03181234567',
    address: 'Chakwal',
    saleofficername: 'Azhar Ali',
    saleoffiercontact: '03069876543'
  },
  {
    id: 33,
    companyName: 'Shield Agro Care',
    type: 'Pesticide',
    phone: '03279876543',
    address: 'Jhelum',
    saleofficername: 'Fakhar Zaman',
    saleoffiercontact: '03184567890'
  },
  {
    id: 34,
    companyName: 'Classic Agronomics',
    type: 'Fertilizer',
    phone: '03384567890',
    address: 'Khushab',
    saleofficername: 'Iftikhar Ahmed',
    saleoffiercontact: '03287654321'
  },
  {
    id: 35,
    companyName: 'Prime Crop Seeds',
    type: 'Seed',
    phone: '03507654321',
    address: 'Rawalpindi',
    saleofficername: 'Imad Wasim',
    saleoffiercontact: '03481234567'
  },
  {
    id: 36,
    companyName: 'Max Kill Chemicals',
    type: 'Pesticide',
    phone: '03071234567',
    address: 'Muridke',
    saleofficername: 'Mohammad Rizwan',
    saleoffiercontact: '03079876543'
  },
  {
    id: 37,
    companyName: 'Al-Jannat Agro Services',
    type: 'Fertilizer',
    phone: '03199876543',
    address: 'Gojra',
    saleofficername: 'Sarfraz Ahmed',
    saleoffiercontact: '03194567890'
  },
  {
    id: 38,
    companyName: 'Pearl Hybrid Seeds',
    type: 'Seed',
    phone: '03284567890',
    address: 'Kamalia',
    saleofficername: 'Shoaib Malik',
    saleoffiercontact: '03297654321'
  },
  {
    id: 39,
    companyName: 'Falcon Crop Nutrition',
    type: 'Fertilizer',
    phone: '03391234567',
    address: 'Pattoki',
    saleofficername: 'Agha Salman',
    saleoffiercontact: '03098765432'
  },
  {
    id: 40,
    companyName: 'Evergreen Bio-Tech',
    type: 'Pesticide',
    phone: '03087654321',
    address: 'Taxila',
    saleofficername: 'Saud Shakeel',
    saleoffiercontact: '03198765432'
  }
];

 }     
 onFilterChangeBox(){
  this.gridApiActive.setGridOption('quickFilterText',this.searchText)
 }


columnDefs: ColDef[] = [
  {
    field: 'id',
    headerName: 'ID'
  },
  {
    field: 'companyName',
    headerName: 'Company Name'
  },
  {
    field: 'type',
    headerName: 'Type'
  },
  {
    field: 'phone',
    headerName: 'Phone'
  },
  {
    field: 'address',
    headerName: 'Address'
  },
  {
    field: 'saleofficername',
    headerName: 'SaleOfficerName'
  },
  {
    field:'saleoffiercontact',
    headerName:'SaleOfficer Contact'
  },{
    headerName:'Actions',
    cellRenderer:(params:any) =>{
      return ` <button class="btn btn-primary btn-sm edit-btn">
        Edit
      </button>

      <button class="btn btn-danger btn-sm delete-btn">
        Delete
      </button>`;
    }
  }
];
 

}
