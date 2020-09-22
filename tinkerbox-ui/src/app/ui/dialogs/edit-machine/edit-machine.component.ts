import { Component, OnInit } from '@angular/core';
import { ConnectorService } from 'src/app/services/connector.service';
import { UiStateService } from 'src/app/services/ui-state.service';
import { MachineService } from 'src/app/services/machine.service';
import { PartFactory } from 'src/k2/part.factory';
import { Engine } from 'src/k2';


@Component({
  selector: 'app-edit-machine',
  templateUrl: './edit-machine.component.html',
  styleUrls: ['./edit-machine.component.css']
})
export class EditMachineComponent implements OnInit {

  display = false;
  addToCurrent: boolean = false;
  machineText: string = "Fixzx";
  constructor(private connect: ConnectorService, private state: UiStateService, private machine: MachineService) { }

  ngOnInit() {
    this.connect.setEditMachineDialog(this);

  }
  showDialog() {
    this.display = true;
    let m = this.connect.getEngine().getMachineJSON(this.state.userId, this.state.machineName);
    this.machineText = JSON.stringify(m); 
  }

  renderMachine() {
    console.log(this.addToCurrent);
    let machine = JSON.parse(this.machineText);

    if (!this.addToCurrent) {
      this.connect.getEngine().newMachine();
    }
    this.connect.getEngine().loadMachineFromJSON(machine);
    /*
    let rows = this.machineText.split("\n");
    console.log(rows.length, rows);
    const engine : Engine = this.connect.getEngine();
    for (let i = 0; i< rows.length-1; i++) {
      let row = rows[i];
      let k2part = PartFactory.createPartFromObject(JSON.parse(row), engine.scene);
      console.log('part',k2part);
      engine.addPart(k2part);

    }
    */
    this.display = false;
  }
  cancel() {
    this.display = false;
  }


}
