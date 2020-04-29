import { Injectable } from '@angular/core';
import {NewMachineComponent} from '../ui/dialogs/new-machine/new-machine.component';
import * as K2 from '../../k2';
import {Part} from '../domain/Part'
import { SaveMachineComponent } from '../ui/dialogs/save-machine/save-machine.component';
@Injectable({
  providedIn: 'root'
})
export class ConnectorService {
  engine : K2.Engine;
  newDialog : NewMachineComponent;
  saveDialog : SaveMachineComponent;
  selectedPart: Part;
  constructor() { }

  setEngine(e : K2.Engine) {
    this.engine = e;
  }
  getEngine() : K2.Engine {
    return this.engine;
  }

  setNewMachineDialog(dialog) {
    this.newDialog = dialog;
  }
  getNewMachineDialog() {
    return this.newDialog;
  }
  setSaveMachineDialog(dialog) {
    this.saveDialog = dialog;
  }
  getSaveMachineDialog() {
    return this.saveDialog;
  }

  setSelectedPart(p : Part) {
    this.selectedPart = p;
  }
 
  getSelectedPart(): Part {
    return this.selectedPart;
  }
}
