import { Component, OnInit } from '@angular/core';
import {ConnectorService} from '../../../services/connector.service';
import { UiStateService } from 'src/app/services/ui-state.service';
import { MachineService } from 'src/app/services/machine.service';
@Component({
  selector: 'app-save-machine',
  templateUrl: './save-machine.component.html',
  styleUrls: ['./save-machine.component.css']
})
export class SaveMachineComponent implements OnInit {

  display = false;
  machineName : String;
  constructor( private connect : ConnectorService, private state : UiStateService, private machineService : MachineService) { }
  ngOnInit() {
    this.connect.setSaveMachineDialog(this);
  }
  showDialog() {
    this.machineName = this.state.machineName;
    this.display = true;
  }
  saveMachine() {
    let json = this.connect.engine.getMachineJSON(this.state.userId, this.machineName);
    console.log("Saving machine",json);
    this.machineService.saveMachine(json);
    
    this.connect.getEngine().newMachine();
    this.display=false;
    this.state.machineName = this.machineName;
  }

  cancel() {
    this.display=false;
  }

}
