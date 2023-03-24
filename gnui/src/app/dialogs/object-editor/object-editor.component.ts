import { Component, OnInit } from '@angular/core';
import {ConnectorService} from '../../connector.service'
import { MatDialogRef , MAT_DIALOG_DATA} from '@angular/material/dialog';
import {CatalogItem} from '../../domain/CatalogItem'
import { Inject } from '@angular/core';
import { PartFactory } from 'src/k2/part/part.factory';
import * as K2 from '../../../k2';
import {U} from '../../../utils'
@Component({
  selector: 'app-object-editor',
  templateUrl: './object-editor.component.html',
  styleUrls: ['./object-editor.component.css']
})
export class ObjectEditorComponent implements OnInit {

  another: boolean = false;
  constructor(private connect : ConnectorService, 
    public dialogRef: MatDialogRef<ObjectEditorComponent>, 
    @Inject(MAT_DIALOG_DATA) public data: CatalogItem) { }

  position: string = "0,0,0";
  rotation: string = "0,0,0";
  dimension: string = "0,0,0";
  ngOnInit(): void {
    this.connect.objectEditor = this;
    //console.log("dimension",this.data.dimension, this.dimension);
    //this.dimension = U.convertNumArrayToString(this.data.dimension);

  }
  onClose() {
    this.dialogRef.close();
  }
  onCreate() {

    this.data.position = U.convertToNumberArray(this.position);
    this.data.rotation = U.convertToNumberArray(this.rotation);
   // this.data.dimension = U.convertToNumberArray(this.dimension);
    //console.log("dimension",this.data.dimension, this.dimension);
    /*console.log("data.id",this.data.id); */
    this.data.id = this.connect.engine.machine.getNextId();
    // console.log("uid = ",this.data.id);
    const k2part : K2.Part = PartFactory.createPart(this.data, this.connect.engine.scene);
    this.connect.engine.machine.addPart(k2part);
    if (!this.another) {
      this.dialogRef.close();
    }
  }

  open() {

  }
}
