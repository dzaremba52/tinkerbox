import { Component, OnInit } from '@angular/core';
import {MatDialog, MatDialogConfig} from "@angular/material/dialog";
import {ConnectorService} from '../connector.service';
import { NewMachineComponent } from '../machine/new-machine/new-machine.component';
import { LoadMachineComponent } from '../machine/load-machine/load-machine.component';
import {MachineService} from '../machine/machine.service';
import { PreferencesComponent } from '../user/preferences/preferences.component';
import {UiStateService} from '../ui-state.service'
import {FileUploadComponent} from './file-upload/file-upload.component'
import {FileSaveComponent} from './file-save/file-save.component'
import {LoadersComponent} from '../machine/loaders/loaders.component'
import {LoaderName} from '../domain/LoaderName'
import {LoaderService} from '../services/loader.service'
import {SaveMachineComponent} from "../machine/save-machine/save-machine.component"
import { Engine, Machine } from 'src/k2';
@Component({
  selector: 'app-menubar',
  templateUrl: './menubar.component.html',
  styleUrls: ['./menubar.component.css']
})
export class MenubarComponent implements OnInit {
  loaders : LoaderName[] = [];
  directories: string [] = [];
  children: string[][] = [];
  menuItems;
  machine : Machine;
  engine: Engine;
  machineName: string = "DEFAULT"
  constructor(
    private connect: ConnectorService,  
    private dialog: MatDialog, 
  
    private loaderService: LoaderService,
    private state: UiStateService) {
   
 
    }

  ngOnInit(): void {
    this.connect.menuBar = this;
    //this.populateLoaders();
  }

  logoClick(): void {
    
  }
  newMachine() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = true;
    dialogConfig.autoFocus = true;
    this.dialog.open(NewMachineComponent, dialogConfig)
  }
  loadMachine() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = true;
    dialogConfig.autoFocus = true;
    this.dialog.open(LoadMachineComponent, dialogConfig)
  }
  saveMachine() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = true;
    dialogConfig.autoFocus = true;
    this.dialog.open(SaveMachineComponent, dialogConfig)

  }

  doPreferences() {
    console.log(this.state.user);
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = true;
    dialogConfig.autoFocus = true;
    dialogConfig.data = this.state.user;
    this.dialog.open(PreferencesComponent, dialogConfig)
  }

  showGrid() {
    this.connect.engine.showGrid(true);
  }
  hideGrid() {
    this.connect.engine.showGrid(false);
  }
  showAxis() {
    this.connect.engine.showAxis(25)
  }
  hideAxis() {
    this.connect.engine.showAxis(0);
  }

  importFile() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = true;
    dialogConfig.autoFocus = true;
    this.dialog.open(FileUploadComponent, dialogConfig)
  }
  exportFile() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = true;
    dialogConfig.autoFocus = true;
    this.dialog.open(FileSaveComponent, dialogConfig)

  }
  openLoaders() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = true;
    dialogConfig.autoFocus = true;
    this.dialog.open(LoadersComponent, dialogConfig)  
  }
  getChildren(node: string) : string[]{

    for (let i = 0; i < this.directories.length; i++) {
      if (this.directories[i] == node)  {
        return this.children[i];
      }
    }
    return []
  }

}
