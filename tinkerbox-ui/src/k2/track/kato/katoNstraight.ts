import {Part, PartType} from '../../basic/part';
import {Track} from '../track'
import {Joint} from '../joint'
import {KU} from "./katoutil"
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 10/20/20
 */
class KatoNStraight extends Track{
   


  constructor(n: string,  l: number, scene: BABYLON.Scene) {
    super(n, PartType.KATONSTRAIGHT);
   // color.toArray
    let color = BABYLON.Color3.FromHexString("#d3d3d3");
     
    this.dimension[0] = 0.54;
    this.dimension[1] = 2.0;
    this.dimension[2] = l;      
  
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
    this.mesh = BABYLON.MeshBuilder.ExtrudeShape("rail1", {shape: baseShape, cap: BABYLON.Mesh.CAP_ALL,
      path: bpath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
    this.mesh.position.y = -bh/2;
    this.color = color;
    let material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;


  
    this.mesh.material = material;
    this.mesh = KU.staightBase(l, scene);
    this.mesh.metadata = this;

    this.addJoints(scene);

    // Create the rail color
    color = BABYLON.Color3.FromHexString("#6c7a86");
    material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;

   
    // First rail
    let mesh2 = BABYLON.MeshBuilder.CreateBox(n, {height: .015, width: .05, depth: l});
    mesh2.position = new BABYLON.Vector3(-0.5,0.3,0);
    mesh2.material = material;
    this.mesh.addChild(mesh2);
    mesh2 = BABYLON.MeshBuilder.CreateBox(n, {height: .025, width: .009, depth: l});
    mesh2.position = new BABYLON.Vector3(-0.5,0.32,0);
    mesh2.material = material;
    this.mesh.addChild(mesh2);
 
    // Second Rail
    mesh2 = BABYLON.MeshBuilder.CreateBox(n, {height: .015, width: .05, depth: l});
    mesh2.position = new BABYLON.Vector3(0.5,0.3,0);
    mesh2.material = material;
    this.mesh.addChild(mesh2);
    mesh2 = BABYLON.MeshBuilder.CreateBox(n, {height: .025, width: .009, depth: l});
    mesh2.position = new BABYLON.Vector3(0.5,0.32,0);
    mesh2.material = material;
    this.mesh.addChild(mesh2);
 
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

  addJoints(scene: BABYLON.Scene) {
    let color0 = BABYLON.Color3.FromHexString("#ff0000");
    let color1 = BABYLON.Color3.FromHexString("#0000ff");
    let j = new Joint('0', this, color0, scene);
    j.mesh.position.z = -1*this.dimension[2]/2;
    this.joints.push(j);
    this.mesh.addChild(j.mesh)
    j = new Joint('1', this, color1, scene);
    j.mesh.position.z = 1*this.dimension[2]/2;
    this.joints.push(j);
    this.mesh.addChild(j.mesh)   
  }
  
}
export {KatoNStraight};