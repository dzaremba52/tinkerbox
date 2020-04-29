import { Component, OnInit } from '@angular/core';
import {ConnectorService} from '../../../services/connector.service';
import { UiStateService } from 'src/app/services/ui-state.service';
@Component({
  selector: 'app-new-machine',
  templateUrl: './new-machine.component.html',
  styleUrls: ['./new-machine.component.css']
})
export class NewMachineComponent implements OnInit {
  display = false;
  constructor( private connect : ConnectorService, private state : UiStateService) { }
  machineName : String;
  ngOnInit() {
    this.connect.setNewMachineDialog(this);
  
  }
  showDialog() {
    this.machineName = this.state.machineName;
    this.display = true;
  }
  newMachine() {
    console.log("Creating machine",this.machineName);
    this.state.machineName = this.machineName;
    this.connect.getEngine().newMachine(this.machineName);
    this.display=false;
  }

  cancel() {
    this.display=false;
  }

}
