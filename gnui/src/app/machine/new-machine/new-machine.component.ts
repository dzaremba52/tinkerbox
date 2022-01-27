import { Component, OnInit } from '@angular/core';
import {ConnectorService} from '../../connector.service'
import { MatDialogRef } from '@angular/material/dialog';
@Component({
  selector: 'app-new-machine',
  templateUrl: './new-machine.component.html',
  styleUrls: ['./new-machine.component.css']
})
export class NewMachineComponent implements OnInit {
  name: string;
  constructor(private connect : ConnectorService, public dialogRef: MatDialogRef<NewMachineComponent>) { }

  ngOnInit(): void {
    this.connect.newMachine = this;
  }

  create() {
    this.connect.engine.newMachine(this.name);
    this.dialogRef.close();
  }

  cancel() {
    this.dialogRef.close();
  }
}
