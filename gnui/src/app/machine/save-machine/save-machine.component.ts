import { Component, OnInit } from '@angular/core';
import {ConnectorService} from '../../connector.service'
import { MatDialogRef } from '@angular/material/dialog';
import {MachineService} from '../machine.service';

@Component({
  selector: 'app-save-machine',
  templateUrl: './save-machine.component.html',
  styleUrls: ['./save-machine.component.css']
})
export class SaveMachineComponent implements OnInit {
  name: string;
  constructor(private connect : ConnectorService, 
    public dialogRef: MatDialogRef<SaveMachineComponent>,
    private machine: MachineService )
     { }

  ngOnInit(): void {
  }

  cancel() {
    this.dialogRef.close();
  }

  save() {
    this.connect.engine.machine.name = this.name;
    this.connect.engine.machine.save(this.machine);
    this.cancel();
  }

}
