import { Component, OnInit } from '@angular/core';
import { ConnectorService } from 'src/app/services/connector.service';
import { UiStateService } from 'src/app/services/ui-state.service';
import { MachineService } from 'src/app/services/machine.service';
import {RBSEngine} from 'src/k2/rbs/engine/engine'
@Component({
  selector: 'app-engine-dialog',
  templateUrl: './engine-dialog.component.html',
  styleUrls: ['./engine-dialog.component.css']
})
export class EngineDialogComponent implements OnInit {
  display = false;
  speed : number;
  engine : RBSEngine = null;
  constructor(private connect : ConnectorService, private state : UiStateService , private machine : MachineService) { }

  ngOnInit() {
    this.connect.setEngineDialog(this);
    this.engine = RBSEngine.getInstance();

  }
  showDialog() {
    this.display = true;
   }

   run() {
    this.engine.run();
   }
   stop() {

    this.engine.stop();
   }
   step() {

    this.engine.step(true);
   }

   start() {
     this.engine.start();
   }

}
