import {Part, PartType} from '../basic/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 1/9/20
 */
class Sprocket extends Part {
  constructor(n: string, c: number, r: number, w: number, scene: BABYLON.Scene) {
    super(n, PartType.SPROCKET);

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
    let base = BABYLON.MeshBuilder.CreateCylinder(n, { height: w, diameter: r, tessellation: 52});
    let finalCSG = BABYLON.CSG.FromMesh(base);

    // Create the subtract shape
    let subDisk = BABYLON.MeshBuilder.CreateCylinder('a', { height: w, diameter: r/10, tessellation: 12});
    let subCSG = BABYLON.CSG.FromMesh(subDisk);

    // Make center hole
    finalCSG = finalCSG.subtract(subCSG);

    // Remove the edge holes
    let delta = (Math.PI*2)/c;
    let angle = 0;
    for (var i = 0; i < c; i++) {
      let x = Math.sin(angle)*(r/2);
      let z = Math.cos(angle)*(r/2);
      console.log(angle, x, z);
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
   /**
    let color = new BABYLON.Color3(0.25,0.25,0.25);
        // @ts-ignore
    this.mesh = BABYLON.Mesh.CreateCylinder(n, w, r, r);
    this.dimension[0] = c;
    this.dimension[1] = r;
    this.dimension[2] = w;
    this.color = color;
    const material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;
    this.mesh.material = material;
    scene.addMesh(this.mesh);

    **/


  }
}
export {Sprocket};