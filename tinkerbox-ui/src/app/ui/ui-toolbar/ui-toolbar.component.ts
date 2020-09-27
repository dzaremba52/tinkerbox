import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import {ConnectorService} from '../../services/connector.service';
@Component({
  selector: 'app-ui-toolbar',
  templateUrl: './ui-toolbar.component.html',
  styleUrls: ['./ui-toolbar.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class UiToolbarComponent implements OnInit {
  
  constructor(private connect : ConnectorService) { }

  ngOnInit() {
  }

  newMachine() {
   this.connect.getNewMachineDialog().showDialog();
  }
  saveMachine() {
    this.connect.getSaveMachineDialog().showDialog();
  }

  loadMachine() {
    this.connect.getLoadMachineDialog().showDialog();
  }

  exportMachine() {
    this.connect.getExportMachineDialog().showDialog();
  }
  importMachine() {

  }

  editMachine() {
    this.connect.getEditMachineDialog().showDialog();
    
  }
  onUpload(event) {
    console.log('onUpload',event);
  }
}
