import {Part, PartType} from '../part/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
* 1/9/20
  * don
 */
class Sprocket extends Part {
constructor(id: string, n: string, c: number, r: number, w: number, scene: BABYLON.Scene) {
    super(id,n, PartType.SPROCKET);
    console.log("Sproket",id,n,c,r,w,scene)
  
    this.dimension[0] = c;
    this.dimension[1] = r;
    this.dimension[2] = w;

    let color = new BABYLON.Color3(0.25,0.25,0.25);
    this.color = color;
    const material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;

    // Create the base shape and base CSG
    let base = BABYLON.MeshBuilder.CreateCylinder(id, { height: w, diameter: r, tessellation: 12});
    let finalCSG = BABYLON.CSG.FromMesh(base);

    // Create the subtract shape
    let subDisk = BABYLON.MeshBuilder.CreateCylinder('a', { height: w, diameter: r/22, tessellation: 12});
    let subCSG = BABYLON.CSG.FromMesh(subDisk);

    // Make center hole
    finalCSG = finalCSG.subtract(subCSG);

    // Remove the edge holes
    let delta = (Math.PI*2)/c;
    let angle = 0;
    for (var i = 0; i < c; i++) {
      let x = Math.sin(angle)*(r/2);
      let z = Math.cos(angle)*(r/2);
      subDisk.position = new BABYLON.Vector3(x,0,z);
      subCSG = BABYLON.CSG.FromMesh(subDisk);
      finalCSG = finalCSG.subtract(subCSG);
      angle += delta;
    }
    // Remove meshes not needed and Set the final mesh
    scene.removeMesh(base);
    scene.removeMesh(subDisk);
    this.mesh = finalCSG.toMesh('cc', material, scene, true);
    this.mesh.metadata = this;


  }
}
export {Sprocket};