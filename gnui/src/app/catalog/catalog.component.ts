import { Component, OnInit } from '@angular/core';
import { CatalogService } from './catalog.service';
import {ConnectorService} from '../connector.service';
import {Catalog, CatalogItem} from '../domain/CatalogItem'
import {MatDialog, MatDialogConfig} from "@angular/material/dialog";
import {ObjectEditorComponent} from '../dialogs/object-editor/object-editor.component'
@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.css']
})
export class CatalogComponent implements OnInit {
  selected = "Pipes"
  parts : CatalogItem [] =null;
  filtered : CatalogItem[] = [];
  constructor(private connect: ConnectorService, private catalog: CatalogService, private dialog: MatDialog) { }

  ngOnInit(): void {
    if (this.parts == null) { 
      this.populateCatalog(); 
    }
    this.updateFiltered();
  }

  onChange(event: Event) {
    console.log((event.target as HTMLSelectElement).value);
    this.selected = (event.target as HTMLSelectElement).value;
    this.updateFiltered();
  }
  openDialog(part: CatalogItem) {
   // console.log("open for ",part.name, part.dimension);
    console.log(part)
    console.log(part.className)
    const dialogConfig = new MatDialogConfig();

    dialogConfig.disableClose = true;
    dialogConfig.autoFocus = true;
    dialogConfig.data = part;

    this.dialog.open(ObjectEditorComponent, dialogConfig);
 
  }
  create(name) {
    console.log("create",name);
    this.connect.objectEditor.open();
  }

  updateFiltered() {
    console.log("UPDATE   filtered group is "+this.selected)
    this.filtered = [];
    for (var part of this.parts) {
      if (part.group == this.selected) {
        this.filtered.push(part);
      }
    }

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
         //console.log('complete');
         this.parts.sort((leftside,rightside): number => {
            if(leftside.id < rightside.id) 
              return -1;
            else 
              return 1;
         })
         //console.log('sorted:',this.parts);
         this.updateFiltered();
         this.ngOnInit();
       }
     );
  }

}
