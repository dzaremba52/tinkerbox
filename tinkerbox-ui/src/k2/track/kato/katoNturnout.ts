import {Part, PartType} from '../../basic/part';
import {Track} from '../track'
import {Joint} from '../joint'
import {UT} from '../../utils'
import * as BABYLON from 'babylonjs';
import { BaseSubMesh } from 'babylonjs';
/**
 * Green River Software
 * don
 * 1/29/2021
 */
class KatoNTurnout extends Track{

  isLeft : boolean;
  radius : number;
  degrees : number;

  constructor(n: string,  l: number, left : number, scene: BABYLON.Scene) {
    super(n, PartType.KATONTURNOUT);
 
    this.isLeft = left == 1; 
    this.type = l;
    this.radius = this.type == 4 ? 48.1 : 71.8;
    this.degrees = 20;
    this.dimension[0] = 0.54;
    this.dimension[1] = 2.0;
    this.dimension[2] = 18.6;      
  
    this.createStraight(n, scene);
    this.createTurnout(n, scene);
    this.addJoints(scene);

   }
   createTurnout(n: string, scene: BABYLON.Scene) {
        let color = BABYLON.Color3.FromHexString("#d3d3d3");
        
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
        let endAngle = this.degrees /2* (Math.PI/180);
        let delta = Math.PI/180;
        let angle = -1*(delta+this.degrees /2* (Math.PI/180));
        let apath = [];
        while (angle <= endAngle) {
            angle += delta;
            apath.push(new BABYLON.Vector3( (this.radius*Math.cos(angle))-this.radius, 0,  this.radius*Math.sin(angle)))
        }

        let basemesh = BABYLON.MeshBuilder.ExtrudeShape("base", {shape: baseShape, cap: BABYLON.Mesh.CAP_ALL,
            path: apath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
        
        // Compute adjusments to place the turnout in the right place
        let ry = this.degrees/2;
        let dx = -1*(bw/2)-0.15;
        let dz = 0;
        if (this.isLeft) {
            ry = 180 - ry;
            dx = dx * -1;
            dz = 1;
        }

        // apply adjustments
        basemesh.rotation.y = UT.ToRad(ry); 
        basemesh.position.x = dx;
        basemesh.position.z = dz;
        this.mesh.addChild(basemesh)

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
        let material = new BABYLON.StandardMaterial('Text', scene);
        material.backFaceCulling = false;
        material.specularColor = color;
        material.ambientColor = color;
        material.diffuseColor = color;

        // first rail
        angle = -1*(delta+this.degrees /2* (Math.PI/180));
        apath = [];
        while (angle <= endAngle) {
            angle += delta;
            apath.push(new BABYLON.Vector3( (this.radius+0.5)*Math.cos(angle)-this.radius, 0,  (this.radius+0.5)*Math.sin(angle)))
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
    angle = -1*(delta+this.degrees /2* (Math.PI/180));
    apath = [];
    while (angle <= endAngle) {
      angle += delta;
      apath.push(new BABYLON.Vector3( (this.radius-0.5)*Math.cos(angle)-this.radius, 0,  (this.radius-0.5)*Math.sin(angle)))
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

        ry = this.degrees/2;
        dx = -1*(bw/2)-0.15;
        dz = 0;
        if (this.isLeft) {
            ry = 180 - ry;
            dx = dx * -1;
            dz = 1;
        }
        // apply adjustments
        mesh3.rotation.y = UT.ToRad(ry); 
        mesh3.position.x = dx;
        mesh3.position.z = dz;
        mesh2.rotation.y = UT.ToRad(ry); 
        mesh2.position.x = dx;
        mesh2.position.z = dz;

        

    

   }
   createStraight(n: string, scene: BABYLON.Scene) {
        let l = this.dimension[2]
        let color = BABYLON.Color3.FromHexString("#d3d3d3");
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
        this.mesh.metadata = this;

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
    let color2 = BABYLON.Color3.FromHexString("#00ff00");

    let j = new Joint('0', this, color0, scene);
    j.mesh.position.z = -1*this.dimension[2]/2;
    this.joints.push(j);
    this.mesh.addChild(j.mesh);

    j = new Joint('1', this, color1, scene);
    j.mesh.position.z = 1*this.dimension[2]/2;
    this.joints.push(j);
    this.mesh.addChild(j.mesh);

    j = new Joint('2', this, color2, scene);
    let dz = -1*(this.dimension[2]/2)+1.2;
    let dx = -2.9;
    let dy = 0.27;
    let ry = UT.ToRad(this.degrees)
    if (this.isLeft) {
        dx = (dx * -1)+0.4;
        ry = ry * -1;
    }

    j.mesh.position.z = dz;
    j.mesh.position.x = dx;
    j.mesh.position.y = dy;
    j.mesh.rotation.y = ry;
    this.joints.push(j);
    this.mesh.addChild(j.mesh)   

  }
  
}
export {KatoNTurnout};