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
  selectedGroup: SelectItem;
  selectdPart: Part;
  constructor(private connect : ConnectorService, private catalog : PartCatalogService) { 
    this.groups = [
      {label: 'Girder and Panel', value : 'GAP'},
      {label: 'Rolling Ball Structures', value : 'RBS'},
      {label: 'Railroad Tracks', value : 'TRACKS'},
      {label: 'Welded Kinetic', value : 'WK'}
 
    ];
  }

  ngOnInit() {
  
    //  let s = this.catalog.getAll().toPromise().then(x => {console.log('all',x)});
      let sub = this.catalog.getAll().subscribe(
        x => { 
          console.log('next',x);
          JSON.parse(x).Items.forEach(p => {
            console.log(p);
            this.parts.push(p)});
        },
        e => console.log('error',e),
        () => console.log('complete')
      );
  }
  onClick(event) {
    let id = event.srcElement.id;
    this.selectdPart = null;
    for (let i = 0; i < this.parts.length; i++) {
      let p = this.parts[i]
      if (p['partId'] == id) {
        this.selectdPart = p;
      }
    }
    this.connect.setSelectedPart(this.selectdPart);
    console.log('click',this.selectdPart);
  }

  changeGroup(event) {
    console.log('group changed',this.selectedGroup);
  }
}
