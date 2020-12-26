import {Part, PartType} from '../basic/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 12/24/20
 */
class Base extends Part {
  mesh2: BABYLON.Mesh;
  constructor(n: string, w: number, h: number, d: number, scene: BABYLON.Scene, incolor: BABYLON.Color3) {
    super(n, PartType.PLYWOOD);
   // color.toArray
    let color = null;
    if (incolor == null) {
      color = BABYLON.Color3.FromHexString("#7cfc00");
    } else {
      color = incolor;
    }
     
    this.dimension[0] = w;
    this.dimension[1] = h;
    this.dimension[2] = d;       
    this.mesh = BABYLON.MeshBuilder.CreateBox(n, {height: h, width: w, depth: d});
  
    this.color = color;
    const material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;
    this.mesh.material = material;
    scene.addMesh(this.mesh);
    this.mesh.metadata = this;

   
 
  }
}
export {Base};