/**
 * Green River Software
 * don
 * 10/9/2021
 */

import * as BABYLON from 'babylonjs';
import { Vector3 } from 'babylonjs/Maths/math.vector';
import { Engine } from '../engine';
import {UT} from '../utils'
import {Side} from './side'

 class CameraCube  {
    engine: Engine;
    mesh: BABYLON.Mesh;
    bmesh: BABYLON.Mesh;
    picked: boolean;
    pickedFace: Side;
   constructor( engine : Engine, scene: BABYLON.Scene) {
        this.engine = engine;
        this.picked = false;
        let size = 0.5;
        let color = BABYLON.Color3.FromHexString("#855E42");

        let material = new BABYLON.StandardMaterial('TextPlaneMaterial', scene);
        var texture = new BABYLON.Texture("./assets/cube_sides.jpg", scene)
        material.diffuseTexture = texture;
        //material.backFaceCulling = false;
        //material.specularColor = color;
        //material.ambientColor = color;
        //material.diffuseColor = color;
        var columns = 6;
        var rows = 1;
        var faceUV = new Array(6);
        for (var i = 0; i < 6; i++) {
             
             faceUV[i] = new BABYLON.Vector4(i/columns, 0, (i+1)/columns, 1/rows)
        }
        var options = {
             faceUV: faceUV,
             wrap: true,
             size: size
        }

        this.mesh = BABYLON.MeshBuilder.CreateBox("CameraCube", options, scene);
        this.mesh.material = material;

        this.bmesh = BABYLON.Mesh.CreateBox("OB", 0.1);
        material = new BABYLON.StandardMaterial('TextPlaneMaterial', scene);
        material.backFaceCulling = false;
        material.specularColor = color;
        material.ambientColor = color;
        material.diffuseColor = color;
        this.bmesh.material = material;
        this.bmesh.position = new BABYLON.Vector3(0,0,20);
        this.mesh.addChild(this.bmesh);

        scene.addMesh(this.mesh);
   }

   isPicked() : boolean {
        return this.picked;
   }

   setPicked(v : boolean) {
        this.picked = v;
   }

   setPickedSide(f: number) {
        if (f == 0 || f == 1) {
          this.pickedFace = Side.Front;
        } else if (f == 2 || f ==3) {
             this.pickedFace = Side.Back;
        } else if (f == 4 || f ==5) {
          this.pickedFace = Side.Left;
        } else if (f == 6 || f ==7) {
          this.pickedFace = Side.Right;
        } else if (f == 8|| f ==9) {
          this.pickedFace = Side.Top;
        } else if (f == 10 || f ==11) {
          this.pickedFace = Side.Bottom;
        }
   }

   setToPickedSide() {
     var vector: BABYLON.Vector3;
     switch(this.pickedFace) {
       case Side.Top:
         vector = new BABYLON.Vector3(UT.PI2, 0, 0);
         break;
       case Side.Bottom:
         vector = new BABYLON.Vector3(-UT.PI2, -0, 0);
         break;
       case Side.Front:
         vector = new BABYLON.Vector3(0, 0, 0);
         break;
       case Side.Back:
         vector = new BABYLON.Vector3(0, UT.PI, 0);
         break;
       case Side.Left:
         vector = new BABYLON.Vector3(0, -UT.PI2, 0);
         break;
       case Side.Right:
         vector = new BABYLON.Vector3(0, UT.PI2, 0);
         break;
     }
     console.log("set rotation to "+vector)
     this.mesh.rotation = vector;
     console.log(this.bmesh.position);
   }
   getPickedFace() : Side {
        return this.pickedFace;
   }
 
 }
 
 export {CameraCube};
 
 