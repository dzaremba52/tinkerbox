import {Part, PartType} from '../part/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 1/9/20
 */
class Ballbearing extends Part {
  constructor(id: string, n: string, r1: number, r2: number, w: number,  scene: BABYLON.Scene) {
    super(id,n, PartType.BALLBEARING);
    this.dimension[0] = r1;
    this.dimension[1] = r2;
    this.dimension[2] = w;
    let r3 = r1 - ((r1-r2)/3);
    let r4 = r1 - (2*(r1-r2)/3);
//console.log(r1,r2,r3,r4);
    // Create the outer color and material
    let color = new BABYLON.Color3(0.75,0.75,0.75);
    this.color = color;
    const material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;
 
    // Create the inner color and material
    let color2 = new BABYLON.Color3(0.175,0.175,0.175);
     const material2 = new BABYLON.StandardMaterial('Text', scene);
    material2.backFaceCulling = false;
    material2.specularColor = color2;
    material2.ambientColor = color2;
    material2.diffuseColor = color2;



     // Create the outer shape and base CSG
     let base = BABYLON.MeshBuilder.CreateCylinder(id, { height: w, diameter: r1, tessellation: 48});
    
     let finalCSG = BABYLON.CSG.FromMesh(base);
 
     // Create the center hole shape
     let subDisk = BABYLON.MeshBuilder.CreateCylinder('a', { height: w, diameter: r2, tessellation: 24});
     let subCSG = BABYLON.CSG.FromMesh(subDisk);
 
     // Make center hole
    finalCSG = finalCSG.subtract(subCSG);
    this.mesh = finalCSG.toMesh('cc', material, scene, true);
    
    this.mesh.material = material;
    scene.addMesh(this.mesh)

    return
     // Create the inner black disk
    let mesh2 = BABYLON.MeshBuilder.CreateCylinder(n, { height: w+0.05, diameter: r3, tessellation: 48});
    let final2CSG = BABYLON.CSG.FromMesh(mesh2);
    final2CSG = final2CSG.subtract(subCSG);
   // this.mesh.addChild(final2CSG.toMesh('cc', material2, scene, true));
 
 
    // Remove meshes not needed and Set the final mesh
    scene.removeMesh(base);
    scene.removeMesh(mesh2);
    
    scene.removeMesh(subDisk);
    this.mesh.metadata = this;


/**
    // Create the outer disk
    this.mesh = BABYLON.MeshBuilder.CreateCylinder(n, { height: w, diameter: r1, tessellation: 48});
    //this.mesh.rotation = new BABYLON.Vector3(1.5707,30,30);
    this.mesh.material = material;

    // Create the inner black disk
    let mesh2 = BABYLON.MeshBuilder.CreateCylinder(n, { height: w+0.05, diameter: r3, tessellation: 48});
    //mesh2.rotation = new BABYLON.Vector3(1.5707,30,30);
    mesh2.material = material2;
    this.mesh.addChild(mesh2);

    // Create the inner black disk
    let mesh3 = BABYLON.MeshBuilder.CreateCylinder(n, { height: w+0.1, diameter: r1, tessellation: 48});
    let finalCSG = BABYLON.CSG.FromMesh(mesh3);

    // Create the subtract shape
    let subDisk = BABYLON.MeshBuilder.CreateCylinder('a', { height: w+0.2, diameter: r2, tessellation: 48});
    let subCSG = BABYLON.CSG.FromMesh(subDisk);
    finalCSG = finalCSG.subtract(subCSG);
    mesh3 = finalCSG.toMesh('cc', material, scene, true);

    this.mesh = mesh3;
//    this.mesh.addChild(mesh3);
   
    scene.removeMesh(mesh3);
    scene.removeMesh(subDisk);
    scene.addMesh(this.mesh);
    this.mesh.metadata = this;
    */
  }
}
export {Ballbearing};