import {Part, PartType} from '../../basic/part';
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
    let color = BABYLON.Color3.FromHexString("#d3d3d3");
     
    this.dimension[0] = 0.54;
    this.dimension[1] = 2.0;
    this.dimension[2] = l;      
    this.mesh = BABYLON.MeshBuilder.CreateBox(n, {height: this.dimension[0], width: this.dimension[1], depth: l});
  
    this.color = color;
    let material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;
    this.mesh.material = material;
    scene.addMesh(this.mesh);
    this.mesh.metadata = this;

    color = BABYLON.Color3.FromHexString("#6c7a86");
    material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;


    // First rail
    this.mesh2 = BABYLON.MeshBuilder.CreateBox(n, {height: .015, width: .05, depth: l});
    this.mesh2.position = new BABYLON.Vector3(-0.5,0.3,0);
    this.mesh2.material = material;
    this.mesh.addChild(this.mesh2);
    this.mesh2 = BABYLON.MeshBuilder.CreateBox(n, {height: .025, width: .009, depth: l});
    this.mesh2.position = new BABYLON.Vector3(-0.5,0.32,0);
    this.mesh2.material = material;
    this.mesh.addChild(this.mesh2);
 
    // Second Rail
    this.mesh2 = BABYLON.MeshBuilder.CreateBox(n, {height: .015, width: .05, depth: l});
    this.mesh2.position = new BABYLON.Vector3(0.5,0.3,0);
    this.mesh2.material = material;
    this.mesh.addChild(this.mesh2);
    this.mesh2 = BABYLON.MeshBuilder.CreateBox(n, {height: .025, width: .009, depth: l});
    this.mesh2.position = new BABYLON.Vector3(0.5,0.32,0);
    this.mesh2.material = material;
    this.mesh.addChild(this.mesh2);
 
    // Create the tie materal
    color = BABYLON.Color3.FromHexString("#654321");
    material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;

    let tieDelta = 0.46;
    let l2 = l /2;
    let zpos = -l2 + .15;
    while (zpos < l2) {
      let tie = BABYLON.MeshBuilder.CreateBox(n, {height: .015, width: 1.65, depth: 0.2});
      tie.position = new BABYLON.Vector3(0,0.29,zpos);
      tie.material = material;
      this.mesh.addChild(tie);
      zpos += tieDelta;
    }
  }
}
export {KatoNStraight};