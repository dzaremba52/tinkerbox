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
@Component({
  selector: 'app-preferences',
  templateUrl: './preferences.component.html',
  styleUrls: ['./preferences.component.css']
})
export class PreferencesComponent implements OnInit {
  machineName: string;
  modelName: string;
  loadMachine: boolean;
  loadModel: boolean;
  machines : MachineName [];
  showGrid: boolean;
  showAxis: boolean;
  directories: string [] = [];
  children: string[][] = [];
  selected = "Pipes"
  filtered: string[] = [];
  defaultGroup: string = "";
  constructor(private connect : ConnectorService, 
      public dialogRef: MatDialogRef<PreferencesComponent>,
      @Inject(MAT_DIALOG_DATA) public data: User,
      public users : UserService,
      private loaderService: LoaderService,
      private machineService: MachineService) { 
    this.connect.preferences = this;
  }

  ngOnInit(): void {
    this.machineName = this.data.machineName;
    this.loadMachine = this.data.loadMachine;
    this.loadModel = this.data.loadModel;
    this.modelName = this.data.modelName;
    this.showGrid = this.data.showGrid;
    this.showAxis = this.data.showAxis;
    this.populateLoaders();
    //this.populateNames();
  }

  save() {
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
    this.data.modelName = this.modelName;
    this.data.loadModel = this.loadModel;
    this.data.showGrid = this.showGrid;
    this.data.showAxis = this.showAxis;
    console.log("modelName",this.modelName)
    this.users.updateUser(this.data);
    this.dialogRef.close();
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
     });
   },
   e => console.log('error',e),
   () => console.log('complete')
 );
 }
 onChange(event: Event) {
  console.log((event.target as HTMLSelectElement).value);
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
