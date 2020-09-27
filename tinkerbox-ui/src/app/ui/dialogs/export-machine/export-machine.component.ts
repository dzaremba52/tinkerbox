import { Component, OnInit } from '@angular/core';
import {ConnectorService} from '../../../services/connector.service';
import { UiStateService } from 'src/app/services/ui-state.service';
import * as FileSaver from 'file-saver';
 
@Component({
  selector: 'app-export-machine',
  templateUrl: './export-machine.component.html',
  styleUrls: ['./export-machine.component.css']
})
export class ExportMachineComponent implements OnInit {
  filename : string;
  display = false;
  constructor( private connect : ConnectorService, private state : UiStateService) {

  }
  ngOnInit() {
    this.connect.setExportMachineDialog(this);
  
  }
  showDialog() {
    this.filename = this.state.machineName+".stl"
    console.log("show export dialog  "+this.filename);
    this.display = true;
  }
  exportMachine() {
    console.log("Export machine to ",this.filename);
    let stl : string = this.connect.getEngine().getMachineSTL(this.state.machineName);
    var blob = new Blob([stl], {type: "text/plain;charset=utf-8"});
    FileSaver.saveAs(blob, this.filename);
    this.display=false;
  }

  cancel() {
    this.display=false;
  }
}
