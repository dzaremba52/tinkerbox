import {Part, PartType} from '../../basic/part';
import * as BABYLON from 'babylonjs';
import { DebugLayerTab } from 'babylonjs';
import {Track} from '../track'
/**
 * Green River Software
 * don
 * 12/23/20
 */
class KatoNCurve extends Track {
  mesh2: BABYLON.Mesh;
  constructor(n: string,  radius: number, degrees: number, scene: BABYLON.Scene) {
    super(n, PartType.KATONCURVE);
   // color.toArray
    let color = BABYLON.Color3.FromHexString("#d3d3d3");
    this.dimension[0] = radius;
    this.dimension[1] = degrees;

    //Shape profile of base
    let baseWidth = 1.0;
    let baseHeight = 0.26;
    let baseShape = [
      new BABYLON.Vector3(baseWidth,  -baseHeight,0),
    new BABYLON.Vector3( -baseWidth, -baseHeight ,0),
    new BABYLON.Vector3( -baseWidth,  baseHeight,0),
    new BABYLON.Vector3( baseWidth,  baseHeight,0)
    ];

    baseShape.push(baseShape[0]);  //close profile

    let endAngle = degrees /2* (Math.PI/180);
    let delta = Math.PI/180;
    let angle = -1*(delta+degrees /2* (Math.PI/180));
    let apath = [];
    while (angle <= endAngle) {
      angle += delta;
      apath.push(new BABYLON.Vector3( radius*Math.cos(angle), 0,  radius*Math.sin(angle)))
    }

    this.mesh = BABYLON.MeshBuilder.ExtrudeShape("base", {shape: baseShape, cap: BABYLON.Mesh.CAP_ALL,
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
      apath.push(new BABYLON.Vector3( (radius+0.5)*Math.cos(angle), 0,  (radius+0.5)*Math.sin(angle)))
    }

    let mesh2= BABYLON.MeshBuilder.ExtrudeShape("rail1", {shape: railShape, cap: BABYLON.Mesh.CAP_ALL,
      path: apath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
    mesh2.position = new BABYLON.Vector3(0,0.42,0);
    mesh2.material = material;
    this.mesh.addChild(mesh2);
    let mesh3= BABYLON.MeshBuilder.ExtrudeShape("rail1", {shape: railBottomShape, cap: BABYLON.Mesh.CAP_ALL,
      path: apath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
    mesh3.position = new BABYLON.Vector3(0,0.38,0);
    mesh3.material = material;
    this.mesh.addChild(mesh3);

    // 2nd rail
    angle = -1*(delta+degrees /2* (Math.PI/180));
    apath = [];
    while (angle <= endAngle) {
      angle += delta;
      apath.push(new BABYLON.Vector3( (radius-0.5)*Math.cos(angle), 0,  (radius-0.5)*Math.sin(angle)))
    }
    mesh2 = BABYLON.MeshBuilder.ExtrudeShape("rail1", {shape: railShape, cap: BABYLON.Mesh.CAP_ALL,
      path: apath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
    mesh2.position = new BABYLON.Vector3(0,0.42,0);
    mesh2.material = material;
    this.mesh.addChild(mesh2);
    mesh3= BABYLON.MeshBuilder.ExtrudeShape("rail1", {shape: railBottomShape, cap: BABYLON.Mesh.CAP_ALL,
      path: apath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
    mesh3.position = new BABYLON.Vector3(0,0.38,0);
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
      tie.position = new BABYLON.Vector3(((radius+0.5)*Math.cos(angle))-0.5, 0.28,  (radius+0.5)*Math.sin(angle));
      tie.rotation = new BABYLON.Vector3(0,-angle,0); 
      tie.material = material;
      this.mesh.addChild(tie);
  
       angle += delta;
     }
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
    let d2 = ((degrees/2)+1.5)*(Math.PI/180)
    c.material = rmaterial;
    c.position.z = radius * Math.sin(d2);
    c.position.x = (radius+0.5) * Math.cos(d2);
    c.rotation.y = -1*(degrees/2)*(Math.PI/180);
    this.mesh.addChild(c);
    c = BABYLON.MeshBuilder.CreateBox(n, {height: .6, width: .5, depth: 0.5});
    c.material = bmaterial;
    d2 = ((degrees/2)-0.0)*(Math.PI/180)
    c.position.z = -radius * Math.sin(d2);
    c.position.x = (radius-0.5) * Math.cos(d2);
    c.rotation.y = 1*degrees/2*(Math.PI/180);
    this.mesh.addChild(c);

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
  oldconstructor(n: string,  radius: number, degrees: number, scene: BABYLON.Scene) {
   // super(n, PartType.KATONCURVE);
   // color.toArray
    let color = BABYLON.Color3.FromHexString("#d3d3d3");
    this.dimension[0] = radius;
    this.dimension[1] = degrees;

    //Shape profile of base
    let baseWidth = 1.0;
    let baseHeight = 0.26;
    let baseShape = [
      new BABYLON.Vector3(baseWidth,  -baseHeight,0),
    new BABYLON.Vector3( -baseWidth, -baseHeight ,0),
    new BABYLON.Vector3( -baseWidth,  baseHeight,0),
    new BABYLON.Vector3( baseWidth,  baseHeight,0)
    ];

    baseShape.push(baseShape[0]);  //close profile

    let endAngle = degrees /1* (Math.PI/180);
    let delta = Math.PI/180;
    let angle = -1*(delta);
    let apath = [];
    while (angle <= endAngle) {
      angle += delta;
      apath.push(new BABYLON.Vector3( radius*Math.cos(angle), 0,  radius*Math.sin(angle)))
    }

    this.mesh = BABYLON.MeshBuilder.ExtrudeShape("base", {shape: baseShape, cap: BABYLON.Mesh.CAP_ALL,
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
    angle = -delta;
    apath = [];
    while (angle <= endAngle) {
      angle += delta;
      apath.push(new BABYLON.Vector3( (radius+0.5)*Math.cos(angle), 0,  (radius+0.5)*Math.sin(angle)))
    }

    let mesh2= BABYLON.MeshBuilder.ExtrudeShape("rail1", {shape: railShape, cap: BABYLON.Mesh.CAP_ALL,
      path: apath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
    mesh2.position = new BABYLON.Vector3(0,0.42,0);
    mesh2.material = material;
    this.mesh.addChild(mesh2);
    let mesh3= BABYLON.MeshBuilder.ExtrudeShape("rail1", {shape: railBottomShape, cap: BABYLON.Mesh.CAP_ALL,
      path: apath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
    mesh3.position = new BABYLON.Vector3(0,0.38,0);
    mesh3.material = material;
    this.mesh.addChild(mesh3);

    // 2nd rail
    angle = -delta;
    apath = [];
    while (angle <= endAngle) {
      angle += delta;
      apath.push(new BABYLON.Vector3( (radius-0.5)*Math.cos(angle), 0,  (radius-0.5)*Math.sin(angle)))
    }
    mesh2 = BABYLON.MeshBuilder.ExtrudeShape("rail1", {shape: railShape, cap: BABYLON.Mesh.CAP_ALL,
      path: apath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
    mesh2.position = new BABYLON.Vector3(0,0.42,0);
    mesh2.material = material;
    this.mesh.addChild(mesh2);
    mesh3= BABYLON.MeshBuilder.ExtrudeShape("rail1", {shape: railBottomShape, cap: BABYLON.Mesh.CAP_ALL,
      path: apath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
    mesh3.position = new BABYLON.Vector3(0,0.38,0);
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
     angle = delta;
     while (angle < (endAngle-delta)) {
      let tie = BABYLON.MeshBuilder.CreateBox(n, {height: .015, width: 1.65, depth: 0.2});
      tie.position = new BABYLON.Vector3(((radius+0.5)*Math.cos(angle))-0.5, 0.28,  (radius+0.5)*Math.sin(angle));
      tie.rotation = new BABYLON.Vector3(0,-angle,0); 
      tie.material = material;
      this.mesh.addChild(tie);
  
       angle += delta;
     }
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
    c.position.z = 0;
    c.position.x = 0.5+radius;
    this.mesh.addChild(c);
    c = BABYLON.MeshBuilder.CreateBox(n, {height: .6, width: .5, depth: 0.5});
    c.material = bmaterial;
    c.position.z = radius * Math.sin(degrees*(Math.PI/180));
    c.position.x = (radius-0.5) * Math.cos(degrees*(Math.PI/180));
    c.rotation.y = -1*degrees*(Math.PI/180);
    this.mesh.addChild(c);

  }

}
export {KatoNCurve};