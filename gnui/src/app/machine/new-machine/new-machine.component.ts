import { Component, OnInit } from '@angular/core';
import {ConnectorService} from '../../connector.service'
import { MatDialogRef } from '@angular/material/dialog';
import {MachineService} from '../machine.service';
import {MachineName} from '../../domain/MachineName'
import { UiStateService } from 'src/app/ui-state.service';
import {Machine} from '../../../k2/machine/machine'
@Component({
  selector: 'app-new-machine',
  templateUrl: './new-machine.component.html',
  styleUrls: ['./new-machine.component.css']
})
export class NewMachineComponent implements OnInit {
  name: string;
  names: MachineName[];
  type: string = "RBS";
  id: string;
  constructor(private connect : ConnectorService, private uiState : UiStateService,
    public dialogRef: MatDialogRef<NewMachineComponent>,
    private machine: MachineService) { 

    }

  ngOnInit(): void {
    this.connect.newMachine = this;
    this.populateNames();
    //this.uid = this.getNextUID();
  }

  create() {
    this.id = "1";
    console.log("NewMachineComponent create")
    this.connect.menuBar.machineName = this.name;
    let machine : Machine = this.connect.engine.newMachine(this.name, this.id, this.uiState.userId,Machine.getType(this.type));
    this.connect.sidebar.newMachineLoaded(machine)
    this.dialogRef.close();
  }

  getNextUID() : string {
    let n = this.names.length + 1;
    return n.toString();
  }
  cancel() {
    this.dialogRef.close();
  }
  populateNames() {

    let sub = this.machine.getMachineNames().subscribe(
   x => { 
     this.names = [];
      x['Items'].forEach(p => {
       let m = new MachineName();
       m.name = p.machineName;
       m.count = p.count;
       m.created = p.created;
       this.names.push(m);
     });
   },
   e => console.log('error',e),
   () => this.id=this.getNextUID()
 );
 }
}
