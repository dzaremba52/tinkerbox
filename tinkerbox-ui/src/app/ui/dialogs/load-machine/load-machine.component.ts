import { Component, OnInit } from '@angular/core';
import { ConnectorService } from 'src/app/services/connector.service';
import { UiStateService } from 'src/app/services/ui-state.service';
import { MachineService } from 'src/app/services/machine.service';
import {MachineName} from 'src/app/domain/MachineName';

@Component({
  selector: 'app-load-machine',
  templateUrl: './load-machine.component.html',
  styleUrls: ['./load-machine.component.css']
})
export class LoadMachineComponent implements OnInit {
  display = false;
  constructor( private connect : ConnectorService, private state : UiStateService , private machine : MachineService) { }
  machineName : String;
  machines : MachineName [];
  selectedMachine: string;
  ngOnInit() {
    this.connect.setLoadMachineDialog(this);
  
  }
  showDialog() {
    this.machineName = this.state.machineName;
    this.display = true;
         let sub = this.machine.getMachineNames().subscribe(
        x => { 
          this.machines = [];
          console.log('next',x);
         // let o = (Object)x;
          console.log(x['Count']);
          x['Items'].forEach(p => {
            console.log(p);
            //this.parts.push(p)
            let m = new MachineName();
            m.name = p.machineName;
            m.count = p.count;
            this.machines.push(m);
          });
        },
        e => console.log('error',e),
        () => console.log('complete')
      );
  }
  loadMachine() {
    console.log("Creating machine",this.machineName);
    this.state.machineName = this.machineName;
    this.connect.getEngine().newMachine();
    this.display=false;
  }

  cancel() {
    this.display=false;
  }
}
