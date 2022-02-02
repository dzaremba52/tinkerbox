import {Part, PartType} from '../../basic/part';
import * as BABYLON from 'babylonjs';
import { DebugLayerTab } from 'babylonjs';
import {Track} from '../track'
import {Joint} from '../joint'
/**
 * Green River Software
 * don
 * 12/23/20
 */
class KatoNCurve extends Track {
  mesh2: BABYLON.Mesh;
  constructor(id: string, n: string,  radius: number, degrees: number, scene: BABYLON.Scene) {
    super(id, n, PartType.KATONCURVE);
   // color.toArray
    let color = BABYLON.Color3.FromHexString("#d3d3d3");
    this.dimension[0] = radius;
    this.dimension[1] = degrees;

    //Shape profile of base
    let baseWidth = 1.2;
    let baseHeight = 0.26;
    let baseShape = [
      new BABYLON.Vector3(baseWidth,  -baseHeight,0),
      new BABYLON.Vector3( -baseWidth, -baseHeight ,0),
      new BABYLON.Vector3( -baseWidth,  baseHeight,0),
      new BABYLON.Vector3( baseWidth,  baseHeight,0)
    ];

    baseShape.push(baseShape[0]);  //close profile
    let bw = 2.4/2;
    let tw = 2.0/2;
    let bh = 0.5;
    baseShape = [
      new BABYLON.Vector3(-bw, 0 ,0),
      new BABYLON.Vector3( -tw, bh ,0),
      new BABYLON.Vector3( tw, bh ,0),
      new BABYLON.Vector3(bw, 0 ,0),
      new BABYLON.Vector3(-bw, 0 ,0)
    ];
    let endAngle = degrees /2* (Math.PI/180);
    let delta = Math.PI/180;
    let angle = -1*(delta+degrees /2* (Math.PI/180));
    let apath = [];
    while (angle <= endAngle) {
      angle += delta;
      apath.push(new BABYLON.Vector3( (radius*Math.cos(angle))-radius, 0,  radius*Math.sin(angle)))
    }

    this.mesh = BABYLON.MeshBuilder.ExtrudeShape(id, {shape: baseShape, cap: BABYLON.Mesh.CAP_ALL,
      path: apath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);

    this.color = color;
    let material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;
    
    this.mesh.material = material;
    //scene.addMesh(this.mesh);
    this.mesh.metadata = this;


    let topRail = 0.68;
    let bottomRail = 0.6;
    let tieHeight = 0.6;

    
    // Rails
    let railWidth = 0.015;
    let railHeight = 0.05;
    let railShape = [
      new BABYLON.Vector3(railWidth,  -railHeight,0),
      new BABYLON.Vector3( -railWidth, -railHeight ,0),
      new BABYLON.Vector3( -railWidth,  railHeight,0),
      new BABYLON.Vector3( railWidth,  railHeight,0)
    ];

    railWidth = 0.05;
    railHeight = 0.015;
    let railBottomShape = [
      new BABYLON.Vector3(railWidth,  -railHeight,0),
      new BABYLON.Vector3( -railWidth, -railHeight ,0),
      new BABYLON.Vector3( -railWidth,  railHeight,0),
      new BABYLON.Vector3( railWidth,  railHeight,0)
    ];
    railBottomShape.push(railBottomShape[0]);  //close profile
    color = BABYLON.Color3.FromHexString("#6c7a86");
    material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;

    // first rail
    angle = -1*(delta+degrees /2* (Math.PI/180));
    apath = [];
    while (angle <= endAngle) {
      angle += delta;
      apath.push(new BABYLON.Vector3( (radius+0.5)*Math.cos(angle)-radius, 0,  (radius+0.5)*Math.sin(angle)))
    }

    let mesh2= BABYLON.MeshBuilder.ExtrudeShape("rail1", {shape: railShape, cap: BABYLON.Mesh.CAP_ALL,
      path: apath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
    mesh2.position = new BABYLON.Vector3(0,topRail,0);
    mesh2.material = material;
    this.mesh.addChild(mesh2);
    let mesh3= BABYLON.MeshBuilder.ExtrudeShape("rail1", {shape: railBottomShape, cap: BABYLON.Mesh.CAP_ALL,
      path: apath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
    mesh3.position = new BABYLON.Vector3(0,bottomRail,0);
    mesh3.material = material;
    this.mesh.addChild(mesh3);

    // 2nd rail
    angle = -1*(delta+degrees /2* (Math.PI/180));
    apath = [];
    while (angle <= endAngle) {
      angle += delta;
      apath.push(new BABYLON.Vector3( (radius-0.5)*Math.cos(angle)-radius, 0,  (radius-0.5)*Math.sin(angle)))
    }
    mesh2 = BABYLON.MeshBuilder.ExtrudeShape("rail1", {shape: railShape, cap: BABYLON.Mesh.CAP_ALL,
      path: apath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
    mesh2.position = new BABYLON.Vector3(0,topRail,0);
    mesh2.material = material;
    this.mesh.addChild(mesh2);
    mesh3= BABYLON.MeshBuilder.ExtrudeShape("rail1", {shape: railBottomShape, cap: BABYLON.Mesh.CAP_ALL,
      path: apath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
    mesh3.position = new BABYLON.Vector3(0,bottomRail,0);
    mesh3.material = material;
    this.mesh.addChild(mesh3);

    // Create the tie materal
    color = BABYLON.Color3.FromHexString("#654321");
    material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;
   
     // 2nd rail
     angle = -1*(degrees /2* (Math.PI/180)-(2*delta));
     while (angle < (endAngle-(1*delta))) {
      let tie = BABYLON.MeshBuilder.CreateBox(n, {height: .015, width: 1.65, depth: 0.2});
      tie.position = new BABYLON.Vector3(((radius+0.5)*Math.cos(angle))-0.5-radius, tieHeight,  (radius+0.5)*Math.sin(angle));
      tie.rotation = new BABYLON.Vector3(0,-angle,0); 
      tie.material = material;
      this.mesh.addChild(tie);
  
       angle += delta;
     }
     this.addJoints(scene);

  }
  addJoints(scene: BABYLON.Scene) {
    let color0 = BABYLON.Color3.FromHexString("#ff0000");
    let color1 = BABYLON.Color3.FromHexString("#0000ff");
    let d2 = ((this.dimension[1]/2))*(Math.PI/180)
    let radius = this.dimension[0];
    
    let j = new Joint('j1','0', this, color0, scene);
    j.mesh.position.z = radius * Math.sin(d2)-0.0;
    j.mesh.position.x = ((radius) * Math.cos(d2))-(radius-0.0);
    j.mesh.rotation.y = -1*((this.dimension[1]/2))*(Math.PI/180);
    this.joints.push(j);
    this.mesh.addChild(j.mesh);

    j = new Joint("j2",'1', this, color1, scene);
    j.mesh.position.z = -1* (radius * Math.sin(d2)-0.0);
    j.mesh.position.x = ((radius) * Math.cos(d2))-(radius-0.0);
    j.mesh.rotation.y = 1*(this.dimension[1]/2)*(Math.PI/180);
    this.joints.push(j);
    this.mesh.addChild(j.mesh)   
  }
  moveToOrigin() {
    let a = this.dimension[1] * (Math.PI/180);
    let dx = 2*this.dimension[0]*Math.cos(a);
    let dz = this.dimension[0]*Math.sin(a);
    //this.mesh.position.x -= dx;
    this.mesh.position.x -= (this.dimension[0]/1);
    //this.mesh.position.x = 0;
   // this.mesh.position.z -= dz;
  }

}
export {KatoNCurve};