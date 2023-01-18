import { Component, OnInit } from '@angular/core';
import {ConnectorService} from '../../connector.service'
import { MatDialogRef , MAT_DIALOG_DATA} from '@angular/material/dialog';
import {Catalog, CatalogItem} from '../../domain/CatalogItem'
import { Inject } from '@angular/core';
@Component({
  selector: 'app-object',
  templateUrl: './object.component.html',
  styleUrls: ['./object.component.css']
})
export class ObjectComponent implements OnInit {


  position: string = "0,0,0";
  rotation: string = "0,0,0";
  constructor(private connect : ConnectorService, 
    public dialogRef: MatDialogRef<ObjectComponent>, 
    @Inject(MAT_DIALOG_DATA) public data: CatalogItem) { }

  ngOnInit(): void {
  }

  onUpdate(): void {

  }

  onClose() : void {

  }
}
