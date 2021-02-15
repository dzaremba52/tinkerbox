import { Injectable } from '@angular/core';
import {NewMachineComponent} from '../ui/dialogs/new-machine/new-machine.component';
import * as K2 from '../../k2';
import {Part} from '../domain/Part'
import { SaveMachineComponent } from '../ui/dialogs/save-machine/save-machine.component';
import { LoadMachineComponent } from '../ui/dialogs/load-machine/load-machine.component';
import { EditMachineComponent } from '../ui/dialogs/edit-machine/edit-machine.component';
import { ExportMachineComponent } from '../ui/dialogs/export-machine/export-machine.component';
import { ObjectEditorComponent } from '../ui/editors/object-editor/object-editor.component';
import {CameraDialogComponent} from '../ui/dialogs/camera-dialog/camera-dialog.component';
import {EngineDialogComponent} from '../ui/dialogs/engine-dialog/engine-dialog.component'
@Injectable({
  providedIn: 'root'
})
export class ConnectorService {
  engine : K2.Engine;
  newDialog : NewMachineComponent;
  saveDialog : SaveMachineComponent;
  loadDialog : LoadMachineComponent;
  editDialog: EditMachineComponent;
  objectEditor: ObjectEditorComponent;
  exportDialog: ExportMachineComponent;
  cameraDialog : CameraDialogComponent;
  engineDialog : EngineDialogComponent;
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
  setCameraDialog(dialog) {
    this.cameraDialog = dialog;
  }
  getCameraDialog() {
    return this.cameraDialog;
  }
  setSaveMachineDialog(dialog) {
    this.saveDialog = dialog;
  }
  getSaveMachineDialog() {
    return this.saveDialog;
  }
  setExportMachineDialog(dialog) {
    this.exportDialog = dialog;
  }
  getExportMachineDialog() {
    return this.exportDialog;
  }
  setLoadMachineDialog(dialog) {
    this.loadDialog = dialog;
  }
  getLoadMachineDialog() {
    return this.loadDialog;
  }
  setEditMachineDialog(dialog) {
    this.editDialog = dialog;
  }
  getEditMachineDialog() {
    return this.editDialog;
  }
  setObjectEditor(dialog) {
    this.objectEditor = dialog;
  }
  getObjectEditor() {
    return this.objectEditor;
  }
   
  setSelectedPart(p : Part) {
    this.selectedPart = p;
  }
 
  getSelectedPart(): Part {
    return this.selectedPart;
  }
  setEngineDialog(dialog) {
    this.engineDialog = dialog;
  }
  getEngineDialog() {
    return this.engineDialog;
  }
}
