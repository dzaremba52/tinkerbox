import {Part, PartType} from '../machine/part';
import * as BABYLON from 'babylonjs';
import {ColumnConnect} from './columnconnect';
/**
 * Green River Software
 * don
 * 1/9/20
 */ 
class Base extends Part {
  points: ColumnConnect[] = [];
  constructor(id: string, n: string, w: number, l: number, h: number, scene: BABYLON.Scene) {
    super(id,n, PartType.BASE);
    this.dimension[0] = w;
    this.dimension[1] = l;
    this.dimension[2] = h;
    this.color = new BABYLON.Color3(0.34,0.54,0.34);
    const box = BABYLON.MeshBuilder.CreateBox(id, {height: h, width: w, depth: l});
    const material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = this.color;
    material.ambientColor = this.color;
    material.diffuseColor = this.color;
    box.material = material;

   
    this.mesh = box;
    this.mesh.metadata = this;

 
  }
}
export {Base};
