import {Part, PartType} from '../basic/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 10/20/20
 */
class KatoNStraight extends Part {
  mesh2: BABYLON.Mesh;
  constructor(n: string,  l: number, scene: BABYLON.Scene) {
    super(n, PartType.KATONSTRAIGHT);
   // color.toArray
    let color = BABYLON.Color3.FromHexString("#855E42");
     
    this.dimension[0] = 1;
    this.dimension[1] = 0.4;
    this.dimension[2] = l;       
    this.mesh = BABYLON.MeshBuilder.CreateBox(n, {height: this.dimension[0], width: this.dimension[1], depth: l});
  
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
export {KatoNStraight};