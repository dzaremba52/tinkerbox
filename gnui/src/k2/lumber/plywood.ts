import {Part, PartType} from '../part/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 10/20/20
 */
class Plywood extends Part {


  constructor(id: string, n: string, w: number, h: number, d: number, scene: BABYLON.Scene) {
    super(id, n, PartType.PLYWOOD);
   // color.toArray
    //console.log("plywood",w,h,d);
    let color = BABYLON.Color3.FromHexString("#855E42");
     
    this.dimension[0] = w;
    this.dimension[1] = h;
    this.dimension[2] = d;       
    let box = BABYLON.MeshBuilder.CreateBox(id, {height: h, width: w, depth: d});
  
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
export {Plywood};