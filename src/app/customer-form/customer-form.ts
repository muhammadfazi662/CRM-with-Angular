import { Component, inject } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
@Component({
  selector: 'app-customer-form',
  imports: [],
  templateUrl: './customer-form.html',
  styleUrl: './customer-form.css',
})
export class CustomerForm {
  private dialogRef = inject(MatDialogRef<CustomerForm>)
  closeForm(){
    this.dialogRef.close();
  }
}
