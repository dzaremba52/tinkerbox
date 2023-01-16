import { Component, OnInit } from '@angular/core';
import {ConnectorService} from '../../connector.service'
import { MatDialogRef } from '@angular/material/dialog';
import {MachineService} from '../machine.service';
import {MachineName} from '../../domain/MachineName'
import {Machine} from "../../../k2/machine/machine"
@Component({
  selector: 'app-load-machine',
  templateUrl: './load-machine.component.html',
  styleUrls: ['./load-machine.component.css']
})
export class LoadMachineComponent implements OnInit {

  names: MachineName[];
  selected: MachineName;
  constructor(private connect : ConnectorService, 
    public dialogRef: MatDialogRef<LoadMachineComponent>, 
    private machine: MachineService) { }

  ngOnInit(): void {
    this.populateNames();
  }
  load() { 
    //this.connect.engine.newMachine(this.name);

  }

  cancel() {
    this.dialogRef.close();
  }

  setSelected(m : MachineName) {
    this.selected = m;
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
   () => console.log('complete')
 );
 }

 loadMachine() {
  if (this.selected != null) {
    console.log("Loading machine",this.selected);
    this.machine.getMachine(this.selected.name).subscribe(
      x => { 
        console.log('getMachine',x);
 
          let machine = Machine.createMachineFromJSON(x, this.connect.engine.scene);
          this.connect.engine.setMachine(machine);
          //this.connect.engine.newMachine(this.selected.name,"1","RBS");
        
         //this.connect.engine.loadMachineFromJSON(x);   

      
      },
      e => console.log('error',e),
      () => console.log('complete')
    );
    

  }
  this.dialogRef.close();
}
}
