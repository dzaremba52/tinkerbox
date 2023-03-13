/**
 * Green River Software
 * don
 * 10/9/2021
 */

 import * as BABYLON from 'babylonjs';
 import {Engine} from '../engine'
 import {Side} from "./side" 
 import {Axis} from '../utils'
import { zip } from 'rxjs';
import { ShowOnDirtyErrorStateMatcher } from '@angular/material/core';
import { ScreenSizeBlock } from 'babylonjs';
 
 class WorkPlane  {
     scene : BABYLON.Scene;
     engine : Engine;
     mesh: BABYLON.LinesMesh;
     dim:number;
     size:number;
     axis:Axis;

     constructor( engine: Engine, dim: number, size: number, axis: Axis, scene: BABYLON.Scene) {
        this.engine = engine;
        this.scene = scene;
        this.dim = dim;
        this.size = size;
        this.axis = axis;
        this.createGrid(dim, size, axis)
     }

    createGrid(dim: number, size: number, axis: Axis) {
        var mylines = [];
        const w : number = dim * size /2;
        var z: number = 0;
        var x: number = 0;
        var y: number = 0;
        var dg = -w;
        var line;
        while (dg <= w) {
            switch(axis) {
                case Axis.Y:
                    line = [new BABYLON.Vector3(-w,0,dg), new BABYLON.Vector3(w,0,dg)];
                    break;
                case Axis.X:
                    line = [new BABYLON.Vector3(0,-w,dg), new BABYLON.Vector3(0,w,dg)];
                    break;
                case Axis.Z:
                    line = [new BABYLON.Vector3(-w,dg,0), new BABYLON.Vector3(w,dg,0)];
                    break;
                  }
            mylines.push(line);
            dg += size;
        }
        dg = -w;
        while (dg <= w) {
            switch(axis) {
                case Axis.Y:
                    line = [new BABYLON.Vector3(dg,0,-w), new BABYLON.Vector3(dg,0,w)];
                    break;
                case Axis.X:
                    line = [new BABYLON.Vector3(0,dg,-w), new BABYLON.Vector3(0,dg,w)];
                    break;
                case Axis.Z:
                    line = [new BABYLON.Vector3(dg,-w,0), new BABYLON.Vector3(dg,w,0)];
                    break;
                  }
            mylines.push(line);
            dg += size;
        }

        /** 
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
        */
        this.mesh = BABYLON.MeshBuilder.CreateLineSystem("linesystem", {lines: mylines},this.scene)
        this.mesh.color = new BABYLON.Color3(.2, .2, .2);
        return this.mesh;
     }

     show(v: boolean) {
         this.mesh.isVisible = v;
     }

     showWithParams(v: boolean, dim : number, size: number,axis:Axis) {
        console.log('showWithparams',dim,size)
        if (dim == this.dim && size == this.size) {
            this.show(v)
        } else {
            this.mesh.dispose();
            this.createGrid(dim, size, axis);
            this.show(v);
            this.dim = dim;
            this.size = size;
            this.axis = axis;
        }
     }
    }

export {WorkPlane};
