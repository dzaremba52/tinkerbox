import { Component, OnInit } from '@angular/core';
import {ConnectorService} from '../../../services/connector.service';
import {PartCatalogService} from '../../../services/part-catalog.service'
import {Part} from '../../../domain/Part';

@Component({
  selector: 'app-parts-list',
  templateUrl: './parts-list.component.html',
  styleUrls: ['./parts-list.component.css']
})
export class PartsListComponent implements OnInit {
  display = false;
  parts : Part [] = [];
  constructor(private connect : ConnectorService, private catalog : PartCatalogService) { }

  ngOnInit() {
    this.connect.setPartsListDialog(this);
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
  showDialog() {
    this.display = true;
  }
}
