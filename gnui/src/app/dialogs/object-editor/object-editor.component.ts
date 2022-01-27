import { Component, OnInit } from '@angular/core';
import {ConnectorService} from '../../connector.service'
import { MatDialogRef , MAT_DIALOG_DATA} from '@angular/material/dialog';
import {Catalog, Part} from '../../domain/Part'
import { Inject } from '@angular/core';
import { PartFactory } from 'src/k2/part.factory';
import * as K2 from '../../../k2';
import {U} from '../../../utils'
@Component({
  selector: 'app-object-editor',
  templateUrl: './object-editor.component.html',
  styleUrls: ['./object-editor.component.css']
})
export class ObjectEditorComponent implements OnInit {

  another: boolean = false;
  constructor(private connect : ConnectorService, public dialogRef: MatDialogRef<ObjectEditorComponent>, @Inject(MAT_DIALOG_DATA) public data: Part) { }
  position: string = "1.0,2.35,-8.5";
  rotation: string = "0,0,0";
  ngOnInit(): void {
    this.connect.objectEditor = this;
  }
  onClose() {
    this.dialogRef.close();
  }
  onCreate() {
    console.log("create part:",this.data.name);
    this.data.position = U.convertToNumberArray(this.position);
    this.data.rotation = U.convertToNumberArray(this.rotation);
    const k2part : K2.Part = PartFactory.createPart(this.data, this.connect.engine.scene);
    this.connect.engine.machine.addPart(k2part);
    if (!this.another) {
      this.dialogRef.close();
    }
  }

  open() {

  }
}
