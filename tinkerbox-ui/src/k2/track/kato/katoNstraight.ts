import {Part, PartType} from '../../basic/part';
import {Track} from '../track'
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 10/20/20
 */
class KatoNStraight extends Track{
  mesh2: BABYLON.Mesh;
  constructor(n: string,  l: number, scene: BABYLON.Scene) {
    super(n, PartType.KATONSTRAIGHT);
   // color.toArray
    let color = BABYLON.Color3.FromHexString("#d3d3d3");
     
    this.dimension[0] = 0.54;
    this.dimension[1] = 2.0;
    this.dimension[2] = l;      
  // this.mesh = BABYLON.MeshBuilder.CreateBox(n, {height: this.dimension[0], width: this.dimension[1], depth: l});
  
    let bw = 2.4/2;
    let tw = 2.0/2;
    let bh = 0.5;
    let baseShape = [
      new BABYLON.Vector3(-bw, 0 ,0),
      new BABYLON.Vector3( -tw, bh ,0),
      new BABYLON.Vector3( tw, bh ,0),
      new BABYLON.Vector3(bw, 0 ,0),
      new BABYLON.Vector3(-bw, 0 ,0)
    ];

    let delta = 0.05;
    let l2 = l /2;
    let zpos = -(l2 ) ;
    let bpath = [];
    while (zpos <= l2) {
      bpath.push(new BABYLON.Vector3(0,0,zpos))
      zpos += delta;
    }
    let base = BABYLON.MeshBuilder.ExtrudeShape("rail1", {shape: baseShape, cap: BABYLON.Mesh.CAP_ALL,
      path: bpath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
    base.position.y = -bh/2;
    this.color = color;
    let material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;


    //scene.addMesh(this.mesh);

    // Substract connectors
    let finalCSG = BABYLON.CSG.FromMesh(base);
    // Create the subtract shape
    let subBox = BABYLON.MeshBuilder.CreateBox(n, {height: .5, width: .5, depth: 0.5},scene);
    subBox.position.z = l2;
    subBox.position.x = -0.5;
    let subCSG = BABYLON.CSG.FromMesh(subBox);
   // finalCSG = finalCSG.subtract(subCSG);
    scene.removeMesh(subBox);
    scene.removeMesh(base);
    this.mesh = finalCSG.toMesh('cc', material, scene);
    this.mesh.material = material;
    this.mesh.metadata = this;

   
    // Add connectors to base
    color = BABYLON.Color3.FromHexString("#ff0000");
    let rmaterial = new BABYLON.StandardMaterial('Text', scene);
    rmaterial.backFaceCulling = false;
    rmaterial.specularColor = color;
    rmaterial.ambientColor = color;
    rmaterial.diffuseColor = color;
    color = BABYLON.Color3.FromHexString("#0000ff");
    let bmaterial = new BABYLON.StandardMaterial('Text', scene);
    bmaterial.backFaceCulling = false;
    bmaterial.specularColor = color;
    bmaterial.ambientColor = color;
    bmaterial.diffuseColor = color;

    let c = BABYLON.MeshBuilder.CreateBox(n, {height: .6, width: .5, depth: 0.5});
    c.material = rmaterial;
    c.position.z = l2+.2;
    c.position.x = 0.5;
    this.mesh.addChild(c);
    c = BABYLON.MeshBuilder.CreateBox(n, {height: .6, width: .5, depth: 0.5});
    c.material = bmaterial;
    c.position.z = -(l2+.2);
    c.position.x = -0.5;
    this.mesh.addChild(c);

     // Create the rail color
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
    l2 = l /2;
    zpos = -l2 +0.15;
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