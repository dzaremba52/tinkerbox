import { Component, OnInit } from '@angular/core';
import { CatalogService } from '../services/catalog.service';
import {Catalog, Part} from '../domain/Part'


@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.css']
})
export class CatalogComponent implements OnInit {
  selected = "Atlas"
  parts : Part [] = [];
  filtered : Part[] = [];
  constructor(private catalog: CatalogService) { }

  ngOnInit(): void {
    this.populateCatalog(); 
    this.updateFiltered();
  }

  onChange(event: Event) {
    console.log((event.target as HTMLSelectElement).value);
    this.selected = (event.target as HTMLSelectElement).value;
    this.updateFiltered();
  }
  onClick(event: Event) {
    console.log(event);
 
  }
  onSelectionChange(event: Event) {
    console.log("selection: "+(event.target as HTMLSelectElement).value)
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
         //console.log('sorted:',this.parts);
         //this.populateItems();
       }
     );
  }

}
