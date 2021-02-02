import {Part, PartType} from '../../basic/part';
import * as BABYLON from 'babylonjs';
import { DebugLayerTab } from 'babylonjs';
 
/**
 * Green River Software
 * don
 * 12/23/20
 */
class KU {
    static baseColor = BABYLON.Color3.FromHexString("#d3d3d3");

    static curvedBase(radius : number, degrees : number, scene : BABYLON.Scene) : BABYLON.Mesh {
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
 
     let mesh = BABYLON.MeshBuilder.ExtrudeShape("base", {shape: baseShape, cap: BABYLON.Mesh.CAP_ALL,
       path: apath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
 
 
     let material = new BABYLON.StandardMaterial('Text', scene);
     material.backFaceCulling = false;
     material.specularColor = KU.baseColor;
     material.ambientColor = KU.baseColor;
     material.diffuseColor = KU.baseColor;

     return mesh;
    }
     static straightTies(l : number, base : BABYLON.Mesh, scene : BABYLON.Scene) {
           // Create the tie materal
           let color = BABYLON.Color3.FromHexString("#654321");
           let material = new BABYLON.StandardMaterial('Text', scene);
           material.backFaceCulling = false;
           material.specularColor = color;
           material.ambientColor = color;
           material.diffuseColor = color;
   
           let l2 = l /2;
           let zpos = -(l2 ) ;
           let tieDelta = 0.46;
           l2 = l /2;
           zpos = -l2 +0.15;
           while (zpos < l2) {
           let tie = BABYLON.MeshBuilder.CreateBox('tie', {height: .015, width: 1.65, depth: 0.2});
           tie.position = new BABYLON.Vector3(0,0.29,zpos);
           tie.material = material;
           base.addChild(tie);
           zpos += tieDelta;
           }
        
     }
    static straightRails(l : number, base : BABYLON.Mesh, scene : BABYLON.Scene)  {
        
        let l2 = l /2;
        let zpos = -(l2 ) ;

        // Create the rail color
        let color = BABYLON.Color3.FromHexString("#6c7a86");
        let material = new BABYLON.StandardMaterial('Text', scene);
        material.backFaceCulling = false;
        material.specularColor = color;
        material.ambientColor = color;
        material.diffuseColor = color;

        // First rail
        let mesh2 = BABYLON.MeshBuilder.CreateBox("b1", {height: .015, width: .05, depth: l});
        mesh2.position = new BABYLON.Vector3(-0.5,0.3,0);
        mesh2.material = material;
        base.addChild(mesh2);
        mesh2 = BABYLON.MeshBuilder.CreateBox("b2", {height: .025, width: .009, depth: l});
        mesh2.position = new BABYLON.Vector3(-0.5,0.32,0);
        mesh2.material = material;
        base.addChild(mesh2);
        // Second Rail
        mesh2 = BABYLON.MeshBuilder.CreateBox("b3", {height: .015, width: .05, depth: l});
        mesh2.position = new BABYLON.Vector3(0.5,0.3,0);
        mesh2.material = material;
        base.addChild(mesh2);
        mesh2 = BABYLON.MeshBuilder.CreateBox("b4", {height: .025, width: .009, depth: l});
        mesh2.position = new BABYLON.Vector3(0.5,0.32,0);
        mesh2.material = material;
        base.addChild(mesh2);
  
       
    }
    static staightBase(l : number, scene: BABYLON.Scene) :BABYLON.Mesh {
        let length = l;
        let bw = 1.2;  // base width
        let tw = 1.0;  // top width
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
          let mesh = BABYLON.MeshBuilder.ExtrudeShape("rail1", {shape: baseShape, cap: BABYLON.Mesh.CAP_ALL,
            path: bpath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
          mesh.position.y = -bh/2;
          let material = new BABYLON.StandardMaterial('Text', scene);
          material.backFaceCulling = false;
          material.specularColor = KU.baseColor;
          material.ambientColor = KU.baseColor;
          material.diffuseColor = KU.baseColor;
          mesh.material = material;
          return mesh;
    }
}

export {KU}
