import { Component, OnInit } from '@angular/core';
import { ConnectorService } from 'src/app/services/connector.service';
import { UiStateService } from 'src/app/services/ui-state.service';
import { MachineService } from 'src/app/services/machine.service';
import {MachineName} from 'src/app/domain/MachineName';
import { UserService } from 'src/app/services/user.service';
@Component({
  selector: 'app-load-machine',
  templateUrl: './load-machine.component.html',
  styleUrls: ['./load-machine.component.css']
})
export class LoadMachineComponent implements OnInit {
  display = false;
  constructor( private connect : ConnectorService, private state : UiStateService 
    , private machine : MachineService,private users : UserService) { }
 
  machines : MachineName [];
  selectedMachine: string;
  addToCurrent : boolean   = false;
  ngOnInit() {
    this.connect.setLoadMachineDialog(this);
   
  } 
  showDialog() {
     this.display = true;
         let sub = this.machine.getMachineNames().subscribe(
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
  loadMachine() {
    if (this.selectedMachine != null) {
      console.log("Loading machine",this.selectedMachine);
      this.state.machineName = this.selectedMachine;
      this.machine.getMachine(this.selectedMachine).subscribe(
        x => { 
          console.log('getMachine',x);
          this.state.machineName = this.selectedMachine;
          if (!this.addToCurrent) {
            this.connect.getEngine().newMachine();
          }
          this.connect.getEngine().loadMachineFromJSON(x);   

        
        },
        e => console.log('error',e),
        () => console.log('complete')
      );
      this.display=false;

    }
  }

  cancel() {
    this.display=false;
  }

  onClick(event) {     
    this.selectedMachine = event.srcElement.id;
    console.log('click',event.srcElement.id);
  }
}
