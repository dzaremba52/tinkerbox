import { Component, OnInit } from '@angular/core';
import { ConnectorService } from 'src/app/services/connector.service';
import { UiStateService } from 'src/app/services/ui-state.service';
import { MachineService } from 'src/app/services/machine.service';

@Component({
  selector: 'app-import-machine',
  templateUrl: './import-machine.component.html',
  styleUrls: ['./import-machine.component.css']
})
export class ImportMachineComponent implements OnInit {

  display = false;
  constructor( private connect : ConnectorService, private state : UiStateService , private machine : MachineService) { }
 
  ngOnInit() {
  }
  showDialog() {
    this.display = true;
  }
  cancel() {
    this.display=false;
  }
  onUpload(event) {
    //console.log(event.files);
  }

}
