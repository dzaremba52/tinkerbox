import { Component, OnInit } from '@angular/core';
import {MatDialog, MatDialogConfig} from "@angular/material/dialog";
import {ConnectorService} from '../connector.service';
import { NewMachineComponent } from '../machine/new-machine/new-machine.component';
import { LoadMachineComponent } from '../machine/load-machine/load-machine.component';
import {MachineService} from '../machine/machine.service';
import { PreferencesComponent } from '../user/preferences/preferences.component';
import {UiStateService} from '../ui-state.service'
@Component({
  selector: 'app-menubar',
  templateUrl: './menubar.component.html',
  styleUrls: ['./menubar.component.css']
})
export class MenubarComponent implements OnInit {

  constructor(
    private connect: ConnectorService,  
    private dialog: MatDialog, 
    private machine: MachineService,
    private state: UiStateService) { }

  ngOnInit(): void {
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
    this.connect.engine.machine.save(this.machine);
  }

  doPreferences() {
    console.log(this.state.user);
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = true;
    dialogConfig.autoFocus = true;
    dialogConfig.data = this.state.user;
    this.dialog.open(PreferencesComponent, dialogConfig)
  }
}
