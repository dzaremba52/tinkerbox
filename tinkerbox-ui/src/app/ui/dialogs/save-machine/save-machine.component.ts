import { Component, OnInit } from '@angular/core';
import {ConnectorService} from '../../../services/connector.service';
import { UiStateService } from 'src/app/services/ui-state.service';
@Component({
  selector: 'app-save-machine',
  templateUrl: './save-machine.component.html',
  styleUrls: ['./save-machine.component.css']
})
export class SaveMachineComponent implements OnInit {

  display = false;
  machineName : String;
  constructor( private connect : ConnectorService, private state : UiStateService) { }
  ngOnInit() {
    this.connect.setSaveMachineDialog(this);
  }
  showDialog() {
    this.machineName = this.state.machineName;
    this.display = true;
  }
  saveMachine() {
    console.log("Saving machine",this.machineName);
    this.connect.getEngine().newMachine(this.machineName);
    this.display=false;
    this.state.machineName = this.machineName;
  }

  cancel() {
    this.display=false;
  }

}
