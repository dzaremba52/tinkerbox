import {Part, PartType} from '../machine/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 10/20/20
 */
class TwoByX extends Part {
  mesh2: BABYLON.Mesh;
  constructor(id: string, n: string, w: number, h: number, l: number, scene: BABYLON.Scene) {
    super(id, n, PartType.TWO_BY_X);
   // color.toArray
   
    let color = BABYLON.Color3.FromHexString("#855E42");
     console.log("TwoByX",w,h,l);
    this.dimension[0] = w;
    this.dimension[1] = h;
    this.dimension[2] = l;       
    this.mesh = BABYLON.MeshBuilder.CreateBox(id, {height: h, width: w, depth: l});
  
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
export {TwoByX};