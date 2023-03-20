import * as BABYLON from 'babylonjs';
import * as K2 from './'
import {Axis} from './utils'
class Camera {
    engine : K2.Engine;
    scene : BABYLON.Scene;
    camera: BABYLON.ArcRotateCamera;
    distance: number = 200;
    position: BABYLON.Vector3 = new BABYLON.Vector3(0,200,200);
 
    constructor(engine : K2.Engine, scene : BABYLON.Scene, canvas) {
        this.engine = engine;
        this.scene = scene;

        var camera = new BABYLON.ArcRotateCamera('Camera', Math.PI / 2, Math.PI / 2, 4, new BABYLON.Vector3(0, 0, 0), scene);
        camera.speed = 10.1;
        camera.lowerRadiusLimit = 2;
        camera.minZ = 0.1;
        camera.setPosition(this.position);
        camera.attachControl(canvas, true);
        //camera.wheelDeltaPercentage = 10;
       // var camera = new BABYLON.ArcRotateCamera("Camera", 0, 0, 10, new BABYLON.Vector3(0, 0, 0), scene);
       // camera.setPosition(new BABYLON.Vector3(20, 200, 400));
       // camera.attachControl(canvas, true);
  
       /*
        var camera = new BABYLON.UniversalCamera("Camera", new BABYLON.Vector3(40,0,0), scene);
        //camera.position= (new BABYLON.Vector3(20, 200, 400));
        camera.attachControl(canvas, true);
        camera.setTarget(BABYLON.Vector3.Zero())
        //camera.upperBetaLimit = (Math.PI / 2) * 0.99;
        */
        camera.onViewMatrixChangedObservable.add(() => {
            //console.log('Vew changed',camera.position)
        });
        this.camera = camera;
        //this.setPosition(new BABYLON.Vector3(0, 0, this.distance))
    }

    setPosition(v : BABYLON.Vector3) {
        this.camera.position = v;
    }
   getPosition():BABYLON.Vector3 {
        return this.camera.position;
    }  
    setLookAt(v: BABYLON.Vector3) {
        this.camera.setTarget(v);
    }
    getLookat():BABYLON.Vector3 {
        return this.camera.getTarget();
    } 
    setDirection(p: BABYLON.Vector3) {
        let targetCamera = <BABYLON.TargetCamera>this.camera;
        targetCamera.cameraDirection = p;
    }

    addMotionCallback(cb) {
        this.camera.onViewMatrixChangedObservable.add(cb);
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