import { Injectable } from '@angular/core';
import {NewMachineComponent} from '../ui/dialogs/new-machine/new-machine.component';
import {PartsListComponent} from '../ui/dialogs/parts-list/parts-list.component';
import * as K2 from '../../k2';
@Injectable({
  providedIn: 'root'
})
export class ConnectorService {
  engine : K2.Engine;
  newDialog : NewMachineComponent;
  partsListDialog : PartsListComponent;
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

  setPartsListDialog(dialog) {
    this.partsListDialog = dialog;
  }

  getPartsListDialog() {
    return this.partsListDialog;
  }
}
