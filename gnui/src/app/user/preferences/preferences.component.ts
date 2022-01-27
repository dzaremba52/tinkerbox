import { Component, OnInit } from '@angular/core';
import {ConnectorService} from '../../connector.service'
import { MatDialogRef , MAT_DIALOG_DATA} from '@angular/material/dialog';
import { Inject } from '@angular/core';
import {User} from '../../domain/User'
@Component({
  selector: 'app-preferences',
  templateUrl: './preferences.component.html',
  styleUrls: ['./preferences.component.css']
})
export class PreferencesComponent implements OnInit {
  machineName: String;
  fileName: String;
  loadMachine: boolean;
  loadFile: boolean;
  constructor(private connect : ConnectorService, 
      public dialogRef: MatDialogRef<PreferencesComponent>,
      @Inject(MAT_DIALOG_DATA) public data: User) { 
    this.connect.preferences = this;
  }

  ngOnInit(): void {
  }

  onClose() {
    this.dialogRef.close();
  }
  onSave() {
    this.dialogRef.close();
  }
 
}
