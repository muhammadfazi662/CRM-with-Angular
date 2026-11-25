import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class CompanyService {
  private apiUrl = 'https://localhost:7239/api/Company';
  constructor(private http: HttpClient){}
  getCompanies(){
    return this.http.get(this.apiUrl);
  }
  createCompany(company:any){
    return this.http.post(this.apiUrl,company);
  }
  updateCompany(id:number,company:any){
    return this.http.put(`${this.apiUrl}/${id}`,company,{responseType:'text'})
  }
  deleteCompany(id:number){
    return this.http.delete(`${this.apiUrl}/${id}`,{responseType:'text'});
  }
}
