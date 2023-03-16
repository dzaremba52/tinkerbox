import * as BABYLON from 'babylonjs';
import * as K2 from './'
import {Axis} from './utils'
class Camera {
    engine : K2.Engine;
    scene : BABYLON.Scene;
    camera: BABYLON.ArcRotateCamera;
    distance: number = 200;
    position: BABYLON.Vector3 = new BABYLON.Vector3(0,0,0);
 
    constructor(engine : K2.Engine, scene : BABYLON.Scene, canvas) {
        this.engine = engine;
        this.scene = scene;
/*
        var camera = new BABYLON.ArcRotateCamera('Camera', Math.PI / 2, Math.PI / 2, 4, new BABYLON.Vector3(0, 0, 0), scene);
        camera.speed = 100.1;
        camera.lowerRadiusLimit = 2;
        camera.minZ = 0.1;
*/
        var camera = new BABYLON.ArcRotateCamera("Camera", 0, 0, 10, new BABYLON.Vector3(0, 0, 0), scene);
        camera.setPosition(new BABYLON.Vector3(20, 200, 400));
        camera.attachControl(canvas, true);
    
        camera.upperBetaLimit = (Math.PI / 2) * 0.99;
    
        this.camera = camera;
        //this.setPosition(new BABYLON.Vector3(0, 0, this.distance))
    }

    setPosition(v : BABYLON.Vector3) {
        this.camera.position = v;
    }
    setLookAt(v: BABYLON.Vector3) {
        this.camera.setTarget(v);
    }
    setDirection(p: BABYLON.Vector3) {
        let targetCamera = <BABYLON.TargetCamera>this.camera;
        targetCamera.cameraDirection = p;
    }

    setAxis(axis : Axis) {
        var vector: BABYLON.Vector3;
        switch (axis) {
            case Axis.Y:
                vector = new BABYLON.Vector3(0,this.distance, 0);
                break;
            case Axis.X:
                vector = new BABYLON.Vector3(this.distance,0,0);    
                break;
            case Axis.Z:
                vector = new BABYLON.Vector3(0,0,this.distance);  
                break;  
            }
        this.setPosition(vector);

    }
}

export {Camera}