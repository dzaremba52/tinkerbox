import {Part, PartType} from '../machine/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 1/9/20
 */
class MetalBentRod extends Part {
  bendLens : number[];
  bendAngles : number[];
  constructor(id: string, n: string, l: number, r: number, bends: number, bendLens : number[], angles : number[], scene: BABYLON.Scene) {
    super(id, n, PartType.METAL_BENT_ROD);
   // color.toArray
    let color = new BABYLON.Color3(0.75,0.75,0.75);
    this.dimension[0] = l;
    this.dimension[1] = r;
    this.dimension[2] = bends;
    this.bendLens = bendLens;
    this.bendAngles = angles;
    this.color = color;
    const material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;


    var path = [];
    path.push(new BABYLON.Vector3(this.bendLens[0], 0, 0.0));
    path.push(new BABYLON.Vector3(0, 0, 0.0));
    path.push(new BABYLON.Vector3(Math.cos(this.bendAngles[0])*this.bendLens[1], 
      Math.sin(this.bendAngles[1])*this.bendLens[1], 0.0));
    path.push(new BABYLON.Vector3(this.bendLens[0], 
      Math.sin(this.bendAngles[1])*this.bendLens[1], 0.0));
  
    var tube = BABYLON.MeshBuilder.CreateTube(id, {path: path, radius: r/2, 
          sideOrientation: BABYLON.Mesh.DOUBLESIDE, updatable: true}, scene);
    this.mesh = tube;
    this.mesh.material = material;
    scene.addMesh(this.mesh);
    this.mesh.metadata = this;


  }
}
export {MetalBentRod};