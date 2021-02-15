import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import {ConnectorService} from '../../services/connector.service';
import {Catalog, Part} from '../../domain/Part'
import { MenuItem } from 'primeng/api';
import {PartCatalogService} from '../../services/part-catalog.service'
import { MenuItemContent } from 'primeng';

 

@Component({
  selector: 'app-ui-toolbar',
  templateUrl: './ui-toolbar.component.html',
  styleUrls: ['./ui-toolbar.component.css'],
  encapsulation: ViewEncapsulation.None
})


export class UiToolbarComponent implements OnInit {
 
  items: MenuItem[];
  parts : Part [] = [];

  constructor(private connect : ConnectorService,private catalog : PartCatalogService) { }

  ngOnInit() {
    this.populateCatalog();   
  }

  populateItems() {
    this.items = [];
    let group : string = "";
    let menuitem : MenuItem = null;
    let subitem : MenuItem = null;
    this.parts.forEach(p => {
     //console.log(p); 
      if (p.group != group) {
        menuitem  = {label: p.group, items: []};
        console.log('menu',menuitem);
        this.items.push(menuitem);
        group = p.group;
      }
      subitem = {label: p.name,  command: (event: any) => {
        this.partSelected(p.partId);
        console.log();}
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
           console.log('part:',p);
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
         console.log('sorted:',this.parts);
         this.populateItems();
       }
     );
  }
  partSelected(id : string) {
    console.log('partSelected: ',id);
    let selectedPart = null;
    for (let i = 0; i < this.parts.length; i++) {
      let p = this.parts[i]
      console.log(p);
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
