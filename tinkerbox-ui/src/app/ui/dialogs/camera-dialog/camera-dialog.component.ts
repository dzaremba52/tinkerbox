import { Component, OnInit } from '@angular/core';
import {ConnectorService} from '../../../services/connector.service';
import * as BABYLON from 'babylonjs';
@Component({
  selector: 'app-camera-dialog',
  templateUrl: './camera-dialog.component.html',
  styleUrls: ['./camera-dialog.component.css']
})
export class CameraDialogComponent implements OnInit {
  display = false;
  posx : number;
  posy : number;
  posz: number;
  lookx : number;
  looky : number;  
  lookz : number;  
  position : BABYLON.Vector3;
  lookat : BABYLON.Vector3;
  constructor( private connect : ConnectorService) { }

  ngOnInit() {
    this.connect.setCameraDialog(this);
   }
  showDialog() {
     this.display = true;
     this.position = this.connect.getEngine().getCamera().position;
    this.posx = this.position.x;
     this.posy = this.position.y;
     this.posz = this.position.z;
     this.lookat = new BABYLON.Vector3(0,0,0);
     this.lookx = this.lookat.x;
     this.looky = this.lookat.y;
     this.lookz = this.lookat.z;
    }

  handleChangePosX(event) {
    this.position.x = event.value;
    this.connect.getEngine().setCameraPosition(this.position);
  }
  handleChangePosY(event) {
    this.position.y = event.value;
    this.connect.getEngine().setCameraPosition(this.position);
  }
  handleChangePosZ(event) {
    this.position.z = event.value;
    this.connect.getEngine().setCameraPosition(this.position);
  }

  handleChangeLookX(event) {
    this.lookat.x = event.value;
    this.connect.getEngine().setCameraDirection(this.lookat);
  }

  handleChangeLookY(event) {
    this.lookat.y = event.value;
    this.connect.getEngine().setCameraDirection(this.lookat);
  }

  handleChangeLookZ(event) {
    this.lookat.z = event.value;
    this.connect.getEngine().setCameraDirection(this.lookat);
  }

}
