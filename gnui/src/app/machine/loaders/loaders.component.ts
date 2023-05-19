import { Component, OnInit } from '@angular/core';
import {LoaderService} from '../../services/loader.service'
import {ConnectorService} from '../../connector.service';
import { MatDialogRef } from '@angular/material/dialog';
import {MachineService} from '../../machine/machine.service';
import { PreferencesComponent } from '../../user/preferences/preferences.component';
import {UiStateService} from '../../ui-state.service'
import {LoaderName} from '../../domain/LoaderName'
import {Machine} from "../../../k2/machine/machine"
@Component({
  selector: 'app-loaders',
  templateUrl: './loaders.component.html',
  styleUrls: ['./loaders.component.css']
})  
export class LoadersComponent implements OnInit {
  directories: string [] = [];
  children: string[][] = [];
  selected = "Pipes"
  filtered: string[] = [];
  prevId: string = null;
  retain : boolean = false;
  constructor(    private connect: ConnectorService,  
    public dialogRef: MatDialogRef<LoadersComponent>, 
    private machines: MachineService,
    private loaderService: LoaderService,
    private state: UiStateService) { }

  ngOnInit(): void {
    this.populateLoaders();
  }

  onChange(event: Event) {
    console.log((event.target as HTMLSelectElement).value);
    this.selected = (event.target as HTMLSelectElement).value;
    this.updateFiltered();   
  }
  cancel() {
    this.dialogRef.close();
  }

  fileSelect(event : PointerEvent) {
    let id = event.srcElement['id'];
    console.log('fileSelect',id)

    if (this.prevId) {
      const pid = document.getElementById(this.prevId);
      pid.style.border='none';
    }
    //let index: Number = (Number)event.
    const fb = document.getElementById(id);
    if (fb) {
      fb.style.border='solid'
      fb.style.borderColor = 'red'
      fb.style.borderWidth = '1px'
    }
    this.prevId = id;
  }
  updateFiltered() {
    console.log("UPDATE   filtered group is "+this.selected)
    this.filtered = [];
    for (var index = 0 ; index < this.directories.length; index++) {
      if (this.directories[index] == this.selected) {
        this.filtered = this.children[index]
      }
    }

  }
  open() {
    if (this.prevId) {
      let ind : number = (Number(this.prevId.substring(5)));
      console.log('index',ind)
      this.loadMachine(this.filtered[ind])
    }
    this.cancel();
  }
  loadMachine(name : string) {
    console.log("loadMachine "+this.selected+"."+name)
      if (!this.retain) {
        this.connect.engine.removeMachine();
      }
      let machineName = this.selected + "/" + name;
      console.log("machineName",machineName)
      if (machineName != null) {
        let sub = this.machines.downloadMachine(machineName).subscribe(
          x => {
            //console.log('next', x);
            let machineData = x['machine'];
            let machine = Machine.createMachineFromJSON(machineData, this.connect.engine.scene);
            this.connect.engine.setMachine(machine);
            this.connect.menuBar.machineName = machine.name;
            this.connect.sidebar.newMachineLoaded(machine)
            //this.connect.engine.loadMachineFromJSON(machine);
          },
          e => console.log('error', e),
          () => {
            console.log('complete');
          }
        );
        //this.users.saveUserMachineToLoad(this.state.userId, machineName);
  
      }
  
   
    this.cancel();
  }
  populateLoaders() {  
     let dir : string = null;
    let sub = this.loaderService.getAll().subscribe(
       x => { 
         let files = x['files'];
         let index = -1;
         files.forEach(f => {
           console.log(f['directory'],f['filename'])
           let loader = new LoaderName(f['directory'],f['filename']);
           if (dir != loader.directory) {
              this.directories.push(loader.directory);
              let kids : string[] = [];
              kids.push(loader.filename);
              this.children.push(kids);
              dir = loader.directory;
              index++;
           } else {
             this.children[index].push(loader.filename);
           }

         });
       },
       e => console.log('error',e),
       () => {
         //console.log('completed loaders');
         //this.populateLoaderItems();
       }
     );

  }
}
