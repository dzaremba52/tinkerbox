import {Part, PartType} from '../machine/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 1/9/20
 */
class FlatIronCut extends Part {
  mesh2: BABYLON.Mesh;
  constructor(id: string, n: string, w: number, h: number, d: number, scene: BABYLON.Scene) {
    super(id, n, PartType.METAL_FLAT_IRON_CUT);
   // color.toArray
    let color = new BABYLON.Color3(0.75,0.75,0.75);
     
    this.dimension[0] = w;
    this.dimension[1] = h;
    this.dimension[2] = d;       
    this.mesh = BABYLON.MeshBuilder.CreateBox(id, {height: h, width: w, depth: d});
  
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
export {FlatIronCut};