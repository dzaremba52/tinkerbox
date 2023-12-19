import {Part, PartType} from '../part/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 10/20/20
 */
class QuarterByX extends Part {
  mesh2: BABYLON.Mesh;
  constructor(id: string, n: string, w: number, h: number, l: number, scene: BABYLON.Scene) {
    super(id, n, PartType.QUARTER_BY_X);
   // color.toArray
    let color = BABYLON.Color3.FromHexString("#a68064");
     
    this.dimension[0] = w;
    this.dimension[1] = h;
    this.dimension[2] = l;       
    let box= BABYLON.MeshBuilder.CreateBox(id, {height: h, width: w, depth: l});
  
    this.color = color;
    const material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;
    
    
    let finalCSG = BABYLON.CSG.FromMesh(box);
    this.mesh = finalCSG.toMesh(id, material, scene, true);

    scene.addMesh(this.mesh);
    this.mesh.metadata = this;

   
 
  }
}
export {QuarterByX};