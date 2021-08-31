import { Component, OnInit } from '@angular/core';
import {ConnectorService} from '../../services/connector.service';
import {PartCatalogService} from '../../services/part-catalog.service'
import {Part} from '../../domain/Part';
import {SelectItem} from 'primeng/api';

@Component({
  selector: 'app-left-nav',
  templateUrl: './left-nav.component.html',
  styleUrls: ['./left-nav.component.css']
})
export class LeftNavComponent implements OnInit {
  parts : Part [] = [];
  groups : SelectItem[] = [];
  selectedGroup: string = "PIPE";
  selectedPart: Part;
  display : boolean = false;
  constructor(private connect : ConnectorService, private catalog : PartCatalogService) {
    this.groups = [
      {label: 'Girder and Panel', value : 'GAP'},
      {label: 'Piping', value : 'PIPE'},
      {label: 'Railroad Tracks', value : 'TRACKS'},
      {label: 'Gears and Sprockets', value : 'GEARS'},
      {label: 'Metal Stock', value : "METAL"}

    ];
  }

  ngOnInit() {
    this.populateCatalog();
  }
  onClick(event) {
    let id = event.srcElement.id;
    this.selectedPart = null;
    for (let i = 0; i < this.parts.length; i++) {
      let p = this.parts[i]
      if (p['partId'] == id) {
        this.selectedPart = p;
      }
    }
    this.connect.setSelectedPart(this.selectedPart);
    console.log('click',this.selectedPart);
  }

  changeGroup(event) {
    console.log('group changed',this.selectedGroup);
    this.populateCatalog();
  }


  populateCatalog() {
     this.parts = [];
     let sub = this.catalog.getAll().subscribe(
        x => {
          //console.log('next',x);
          JSON.parse(x).Items.forEach(p => {
            console.log(p);
            if (p.group == this.selectedGroup) {
              this.parts.push(p);
            }
            });
        },
        e => console.log('error',e),
        () => console.log('complete')
      );
   }
}
