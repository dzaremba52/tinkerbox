import {Part, PartType} from '../basic/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 1/9/20
 */
class FlatIron extends Part {
  mesh2: BABYLON.Mesh;
  constructor(n: string, w: number, h: number, d: number, scene: BABYLON.Scene) {
    super(n, PartType.METAL_FLAT_IRON);
   // color.toArray
    let color = new BABYLON.Color3(0.75,0.75,0.75);
     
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
export {FlatIron};