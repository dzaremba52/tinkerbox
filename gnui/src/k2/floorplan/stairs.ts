import {Part, PartType} from '../basic/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 10/20/20
 */
class Stairs extends Part {
  default_image = "./assets/concrete2.jpg"
  constructor(id: string, n: string,  w: number, h: number, scene: BABYLON.Scene) {
    super(id, n, PartType.STAIRS);

    this.dimension[0] = w;
    this.dimension[1] = h;

    let color = BABYLON.Color3.FromHexString("#855E42");
    this.color = color;
    const material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;
 
    this.mesh = BABYLON.MeshBuilder.CreateBox(id, {height: h, width: w, depth: h},scene)
    this.mesh.visibility = 0;

    let dh = .6
    let dw = .4
    let h1 = 0
    while (h1 <= h) {
        let m =  BABYLON.MeshBuilder.CreateBox(id, {height: h, width: w, depth: 2},scene)
    }
  

 

    this.mesh.material = material;
    scene.addMesh(this.mesh);
    this.mesh.metadata = this;

   
 
  }
}
export {Stairs};