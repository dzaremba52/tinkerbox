import { Component, OnInit } from '@angular/core';
import { ConnectorService } from 'src/app/services/connector.service';
import { UiStateService } from 'src/app/services/ui-state.service';
import { MachineService } from 'src/app/services/machine.service';
import { Part } from 'src/app/domain/Part';
import { PartFactory } from 'src/k2/part.factory';
import * as K2 from '../../../../k2';
@Component({
  selector: 'app-object-editor',
  templateUrl: './object-editor.component.html',
  styleUrls: ['./object-editor.component.css']
})
export class ObjectEditorComponent implements OnInit {
  display = false;
  part : Part = null;
  constructor( private connect : ConnectorService, private state : UiStateService , private machine : MachineService) { }
  colorHex = "#FF0000";
  x : number = 0.0;
  y : number = 0.0;
  z : number = 0.0;
  rx : number = 0.0;
  ry : number = 0.0;
  rz : number = 0.0;
  d0 : number = 0.0;
  d1 : number = 0.0;
  d2 : number = 0.0;   
  d3 : number = 0.0;
  ngOnInit() {
    this.connect.setObjectEditor(this);
  }
  cancel() {
    this.display=false;
  }
  onChange(event) {
    //console.log(this.colorHex);
  }
  setPart(p : Part) {
    this.part = p;
    this.d0 = p.dimension[0];
    this.d1 = p.dimension[1];
    this.d2 = p.dimension[2];
    this.d3 = p.dimension[3];
  }
  addToScene() {
    this.display = false;
    this.part.color = this.colorHex;
    this.part.position = [0,0,0];
    this.part.position[0] = this.x;
    this.part.position[1] = this.y;
    this.part.position[2] = this.z;
    this.part.rotation = [0,0,0];
    this.part.rotation[0] = this.rx;
    this.part.rotation[1] = this.ry;
    this.part.rotation[2] = this.rz;
    this.part.dimension = [0,0,0];
    this.part.dimension[0] = this.d0;
    this.part.dimension[1] = this.d1;
    this.part.dimension[2] = this.d2;
    this.part.dimension[3] = this.d3;
    if (this.part != null) {
     // console.log(this.part)
      const k2part : K2.Part = PartFactory.createPart(this.part, this.connect.engine.scene);
      if (k2part != null) {
        this.connect.engine.machine.addPart(k2part);
      }
    }
  }
}
