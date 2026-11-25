import { Component } from '@angular/core';
import { MatDialogModule, MatDialogClose, MatDialogActions } from '@angular/material/dialog';
import { MatButtonModule, MatAnchor } from '@angular/material/button';
import { MatDialogContent } from '@angular/material/dialog';

@Component({
  selector: 'app-confrim-dialog',
  imports: [MatDialogClose, MatAnchor,MatDialogContent,MatDialogActions],
  templateUrl: './confrim-dialog.html',
  styleUrl: './confrim-dialog.css',
})
export class ConfrimDialog {}
