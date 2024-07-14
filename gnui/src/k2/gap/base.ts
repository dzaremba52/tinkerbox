import {Part, PartType} from '../part/part';
import * as BABYLON from 'babylonjs';
import {ColumnConnect} from './columnconnect';
import {UT} from '../utils'
/**
 * Green River Software
 * don
 * 1/9/20
 */ 
class Base extends Part {
  points: ColumnConnect[] = [];
  constructor(id: string, n: string, w: number, l: number, h: number,color: string,  scene: BABYLON.Scene) {
    super(id,n, PartType.BASE);
    console.log(w,l,h,scene)
    this.dimension[0] = w;
    this.dimension[1] = l;
    this.dimension[2] = h;
    this.color = UT.getColorFromObject(color)
    let box  = BABYLON.MeshBuilder.CreateBox(id, {height: h, width: w, depth: l});
    const material = new BABYLON.StandardMaterial('Text5', scene);
    material.backFaceCulling = false;
    material.specularColor = this.color;
    material.ambientColor = this.color;
  //  material.emissiveColor = this.color;
    material.diffuseColor = this.color;
    //this.mesh.material = material;

    let finalCSG = BABYLON.CSG.FromMesh(box);
    // Add the holes
   
    // Create the subtract shape
    let subDisk = BABYLON.MeshBuilder.CreateCylinder('a', { height: h, diameter: 0.02, tessellation: 12});
    let subCSG = BABYLON.CSG.FromMesh(subDisk);

    // Make center hole
    finalCSG = finalCSG.subtract(subCSG);


    this.mesh = finalCSG.toMesh(id, material, scene, true);
    scene.addMesh(this.mesh)
    scene.removeMesh(subDisk);
    this.mesh.metadata = this;

 
  }
}
export {Base};
