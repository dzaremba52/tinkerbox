import { Component, OnInit } from '@angular/core';
import * as K2 from '../../k2';
import {CopperElbow} from '../../k2/pipes/copperelbow'
import {Engine, FreeCamera, HemisphericLight, Mesh, Scene, Vector3} from 'babylonjs';

@Component({
  selector: 'app-workspace',
  templateUrl: './workspace.component.html',
  styleUrls: ['./workspace.component.css']
})
export class WorkspaceComponent implements OnInit {
  canvas: HTMLCanvasElement;
  title = 'gnui';

  k2engine: K2.Engine;
  k2scene;
  constructor() { }

  ngOnInit(): void {
    this.canvas = document.getElementById('theCanvas') as HTMLCanvasElement;
    console.log("canvas = "+this.canvas);
    this.k2engine = K2.Engine.getInstance(this.canvas);

    this.k2scene = this.k2engine.getScene();
    let el:CopperElbow  = new CopperElbow("e1",5,1,this.k2engine.getScene());
 
  }

  createCamera(scene: Scene) {
    const camera = new FreeCamera('camera1', new Vector3(0, 5, -10), scene);

   camera.setTarget(Vector3.Zero());

    return camera;
 
  }

  createScene(scene: Scene, canvas: HTMLCanvasElement) {
    const light = new HemisphericLight('light', new Vector3(0, 1, 0), scene);
    light.intensity = 0.7;

   const sphere = Mesh.CreateSphere('sphere', 16, 2, scene);
   sphere.position.y = 1;

    Mesh.CreateGround('ground', 6, 6, 2, scene);
  }

}
