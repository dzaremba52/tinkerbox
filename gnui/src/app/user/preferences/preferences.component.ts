import { Component, OnInit } from '@angular/core';
import {ConnectorService} from '../../connector.service'
import { MatDialogRef , MAT_DIALOG_DATA} from '@angular/material/dialog';
import { Inject } from '@angular/core';
import {User} from '../../domain/User'
import {UserService} from '../user.service';
import {MachineService} from '../../machine/machine.service';
import {MachineName} from '../../domain/MachineName'
@Component({
  selector: 'app-preferences',
  templateUrl: './preferences.component.html',
  styleUrls: ['./preferences.component.css']
})
export class PreferencesComponent implements OnInit {
  machineName: string;
  fileName: string;
  loadMachine: boolean;
  loadFile: boolean;
  machines : MachineName [];
  showGrid: boolean;
  constructor(private connect : ConnectorService, 
      public dialogRef: MatDialogRef<PreferencesComponent>,
      @Inject(MAT_DIALOG_DATA) public data: User,
      public users : UserService,
      private machineService: MachineService) { 
    this.connect.preferences = this;
  }

  ngOnInit(): void {
    this.machineName = this.data.machineName;
    this.loadMachine = this.data.loadMachine;
    this.loadFile = this.data.loadFile;
    this.fileName = this.data.fileName;
    this.showGrid = this.data.showGrid;
    //this.populateNames();
  }

  onClose() {
    this.dialogRef.close();
  }
  onSave() {
    this.data.loadMachine = this.loadMachine;
    this.data.machineName = this.machineName;
    this.data.fileName = this.fileName;
    this.data.loadFile = this.loadFile;
    this.data.showGrid = this.showGrid;
    this.users.updateUser(this.data);
    this.dialogRef.close();
  }
  populateNames() {

    let sub = this.machineService.getMachineNames().subscribe(
   x => { 
     this.machines = [];
      x['Items'].forEach(p => {
       let m = new MachineName();
       m.name = p.machineName;
       m.count = p.count;
       m.created = p.created;
       this.machines.push(m);
     });
   },
   e => console.log('error',e),
   () => console.log('complete')
 );
 }
}
