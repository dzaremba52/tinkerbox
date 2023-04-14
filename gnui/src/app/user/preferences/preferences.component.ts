import { Component, OnInit } from '@angular/core';
import {ConnectorService} from '../../connector.service'
import { MatDialogRef , MAT_DIALOG_DATA} from '@angular/material/dialog';
import { Inject } from '@angular/core';
import {User} from '../../domain/User'
import {UserService} from '../user.service';
import {MachineService} from '../../machine/machine.service';
import {MachineName} from '../../domain/MachineName'
import {LoaderName} from '../../domain/LoaderName'
import {LoaderService} from '../../services/loader.service'
import {Machine} from "../../../k2/machine/machine"
import {UiStateService} from "../../ui-state.service"
@Component({
  selector: 'app-preferences',
  templateUrl: './preferences.component.html',
  styleUrls: ['./preferences.component.css']
})
export class PreferencesComponent implements OnInit {
  machineName: string;
  modelName: string;
  loadMachine: boolean = false;
  loadModel: boolean = false;
  machines : MachineName [];
  showGrid: boolean;
  showAxis: boolean;
  directories: string [] = [];
  children: string[][] = [];
  selected = "Pipes"
  filtered: string[] = [];
  defaultGroup: string = "";
  prevId: string = null;
  constructor(private connect : ConnectorService, 
      public dialogRef: MatDialogRef<PreferencesComponent>,
      @Inject(MAT_DIALOG_DATA) public data: User,
      public users : UserService,
      private loaderService: LoaderService,
      private uiState : UiStateService,
      private machineService: MachineService) { 
    this.connect.preferences = this;
  }

  ngOnInit(): void {
    this.setUser();
    /*
    this.machineName = this.data.machineName;
    this.loadMachine = this.data.loadMachine;
    this.loadModel = this.data.loadModel;
    this.modelName = this.data.modelName;
    this.showGrid = this.data.showGrid;
    this.showAxis = this.data.showAxis;
    */
    this.populateLoaders();
    this.populateNames();
  }

  setUser() {
    this.data = this.uiState.getUser();
    console.log("user",this.data)
  }
  save() {
    this.onSave();
    this.onClose();
  }
  cancel() {
    this.onClose();
  }
  onClose() {
    this.dialogRef.close();
  }
  onSave() {
    this.data.loadMachine = this.loadMachine;
    this.data.machineName = this.machineName;
    this.data.modelName = this.selected+"/"+this.modelName;
    this.data.loadModel = this.loadModel;
    this.data.showGrid = this.showGrid;
    this.data.showAxis = this.showAxis;
    this.data.defaultCatalog = this.defaultGroup;
   // console.log("modelName",this.modelName)
    this.users.updateUser(this.data);
    this.dialogRef.close();
  }
  loadMachineChanged() {
    this.setUI();
  }
  setUI() {
    let np : HTMLInputElement = (document.getElementById("machineSelect") as HTMLInputElement)
    if (np) {
      np.disabled = !this.loadMachine ? true : false;
    }
    if (this.loadMachine) {
      let np : HTMLInputElement = (document.getElementById("machineSelect") as HTMLInputElement)
    }
  }
  populateNames() {

    let sub = this.machineService.getMachineNames().subscribe(
   x => { 
     this.machines = [];
      x['Items'].forEach(p => {
       let m = new MachineName();
       m.name = p.machineName;
       m.count = p.count;
       m.created = p.created;
       this.machines.push(m);
       console.log('machine',m.name)
     });
   },
   e => console.log('error',e),
   () => console.log('complete')
 );
 }

 fileSelect(event : PointerEvent) {
  let id : string  = event.srcElement['id'];
  let index = id.substring(5,id.length);
  
  this.modelName = this.filtered[index]
  console.log(this.selected+"/"+this.modelName)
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

 onChange(event: Event) {
  console.log((event.target as HTMLSelectElement).value);
  this.selected = (event.target as HTMLSelectElement).value;
  this.updateFiltered();   
}
dirChanged(event: Event) {
  this.selected = (event.target as HTMLSelectElement).value;
  this.updateFiltered();  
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
nameChange(event) {

}
selectedMachine(name : string) {
  console.log("selectedMachine "+this.selected+"."+name)
    this.connect.engine.removeMachine()
    this.modelName = this.selected + "/" + name;

    if (this.modelName != null) {
      let sub = this.machineService.downloadMachine(this.modelName).subscribe(
        x => {
          //console.log('next', x);
          let machineData = x['machine'];
          let machine = Machine.createMachineFromJSON(machineData, this.connect.engine.scene);
          this.connect.engine.setMachine(machine);
          //this.connect.engine.loadMachineFromJSON(machineData);
        },
        e => console.log('error', e),
        () => {
          console.log('complete');
        }
      );
      //this.users.saveUserMachineToLoad(this.state.userId, machineName);

    }  
}
}
