import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import {ConnectorService} from '../../services/connector.service';
import {LoaderName} from '../../domain/LoaderName'
import {Catalog, Part} from '../../domain/Part'

import { MenuItem } from 'primeng/api';
import {PartCatalogService} from '../../services/part-catalog.service'
import {LoaderService} from '../../services/loader.service'
import { GalleriaThumbnails, MenuItemContent } from 'primeng';
import { MachineService } from 'src/app/services/machine.service';
import { UserService } from 'src/app/services/user.service';
import { UiStateService } from 'src/app/services/ui-state.service';
import {User} from 'src/app/domain/User';
    
@Component({
  selector: 'app-ui-toolbar',
  templateUrl: './ui-toolbar.component.html',
  styleUrls: ['./ui-toolbar.component.css'],
  encapsulation: ViewEncapsulation.None
})
 

export class UiToolbarComponent implements OnInit {
 
  items: MenuItem[];
  parts : Part [] = [];
  loaderItems : MenuItem[];
  loaders : LoaderName[] = [];

  constructor(private connect : ConnectorService,private catalog : PartCatalogService, 
    private machines: MachineService,private loaderService : LoaderService,
    private users : UserService, private state : UiStateService) { }

  ngOnInit() {
    this.populateCatalog(); 
    this.populateLoaders();  
  }

  populateLoaders() {
    this.loaders = [];
    let sub = this.loaderService.getAll().subscribe(
       x => { 
         let files = x['files'];
         files.forEach(f => {
           //console.log(f['directory'],f['filename'])
           let loader = new LoaderName(f['directory'],f['filename']);
           this.loaders.push(loader);
         });
       },
       e => console.log('error',e),
       () => {
         //console.log('completed loaders');
         this.populateLoaderItems();
       }
     );

  }

  populateLoaderItems() {
    this.loaderItems = [];
    let dir : string = "";
    let menuitem : MenuItem = null;
    let subitem : MenuItem = null; 
    this.loaders.forEach(l => {
      if (l.directory != dir) {
        menuitem  = {label: l.directory, items: []};
        //console.log('loader menu',menuitem);
        this.loaderItems.push(menuitem);
        dir = l.directory;
      }
      subitem = {label:l.filename, command: (event: any) => {
        this.loaderSelected(l);
        //console.log();
      }};
      menuitem.items.push(subitem)
    });  
  }

  loaderSelected(loader: LoaderName) {
    console.log('loading ', loader);
    let machineName = loader.directory + "/" + loader.filename;

    if (machineName != null) {
      let sub = this.machines.downloadMachine(machineName).subscribe(
        x => {
          //console.log('next', x);
          let machine = x['machine'];
          this.connect.engine.loadMachineFromJSON(machine);
        },
        e => console.log('error', e),
        () => {
          console.log('complete');
        }
      );
      this.users.saveUserMachineToLoad(this.state.userId, machineName);

    }

  }

  populateItems() {
    this.items = [];
    let group: string = "";
    let menuitem: MenuItem = null;
    let subitem: MenuItem = null;
    this.parts.forEach(p => {
      //console.log(p); 
      if (p.group != group) {
        menuitem = { label: p.group, items: [] };
        //console.log('menu',menuitem);
        this.items.push(menuitem);
        group = p.group;
      }
      subitem = {
        label: p.name, command: (event: any) => {
          this.partSelected(p.partId);
          //console.log();
        }
      }
      menuitem.items.push(subitem);
    })
  }
 
  populateCatalog() {
    this.parts = [];
    let sub = this.catalog.getAll().subscribe(
       x => {
         //console.log('next',x);
         JSON.parse(x).Items.forEach(p => {
           //console.log('part:',p);
            this.parts.push(p);
           });
       },
       e => console.log('error',e),
       () => {
         console.log('complete');
         this.parts.sort((leftside,rightside): number => {
            if(leftside.partId < rightside.partId) 
              return -1;
            else 
              return 1;
         })
         //console.log('sorted:',this.parts);
         this.populateItems();
       }
     );
  }
  partSelected(id : string) {
  //  console.log('partSelected: ',id);
    let selectedPart = null;
    for (let i = 0; i < this.parts.length; i++) {
      let p = this.parts[i]
      //console.log(p);
      if (p['partId'] == id) {
        selectedPart = p;
      }
    }
    if (selectedPart != null) {
      this.connect.setSelectedPart(selectedPart);
      this.connect.getObjectEditor().setPart(selectedPart);
      this.connect.getObjectEditor().display = true;
    }

  }

  newMachine() {
   this.connect.getNewMachineDialog().showDialog();
  }
  saveMachine() {
    this.connect.getSaveMachineDialog().showDialog();
  }

  loadMachine() {
    this.connect.getLoadMachineDialog().showDialog();
  }


  showCameraDialog() {
    this.connect.getCameraDialog().showDialog();
  }
  exportMachine() {
    this.connect.getExportMachineDialog().showDialog();
  }
  importMachine() {

  }
 
  showEngineDialog() {
    this.connect.getEngineDialog().showDialog();
  }

  editMachine() {
    this.connect.getEditMachineDialog().showDialog();
    
  }
  onUpload(event) {
    console.log('onUpload',event);
  }
}
