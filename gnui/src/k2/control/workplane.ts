/**
 * Green River Software
 * don
 * 10/9/2021
 */

 import * as BABYLON from 'babylonjs';
 import {Engine} from '../engine'
 import {Side} from "./side" 
 import {UT} from '../utils'
import { zip } from 'rxjs';
 
 class WorkPlane  {
     scene : BABYLON.Scene;
     engine : Engine;


     constructor( engine: Engine, dim: number, size: number, scene: BABYLON.Scene) {
        this.engine = engine;
        this.scene = scene;

        var mylines = [];
        const w : number = dim * size /2;
        var z: number = 0;
        var x: number = 0;
        z = -w;
        while (z <= w) {
            var line = [new BABYLON.Vector3(-w,0,z), new BABYLON.Vector3(w,0,z)];
            mylines.push(line);
            z+=size;
        }
        x = -w;
        while (x <= w) {
            var line = [new BABYLON.Vector3(x,0,-w), new BABYLON.Vector3(x,0,w)];
            mylines.push(line);
            x+=size;
          
        }
        const lineSystem = BABYLON.MeshBuilder.CreateLineSystem("linesystem", {lines: mylines},scene)
     }
    }

export {WorkPlane};
