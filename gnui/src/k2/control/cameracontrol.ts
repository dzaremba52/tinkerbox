/**
 * Green River Software
 * don
 * 10/9/2021
 */

 import * as BABYLON from 'babylonjs';
 import {CameraCube} from './cameracube'
 import {Camera} from '../camera'
 import {Engine} from '../engine'
 import {Side} from "./side" 
 import {UT} from '../utils'
 import * as GUI from 'babylonjs-gui';
 import {ButtonType, ControlButton} from './ctrlbutton';
 var isTimeout : Boolean = false;
 var cameraDistance: number = 20;
 var cameraAxis: BABYLON.Vector3 = BABYLON.Axis.Y;
 var cameraAngle: number = 0;
 var gThis: CameraControl = null;
 var gui:GUI.AdvancedDynamicTexture = null;
 class CameraControl  {
     scene : BABYLON.Scene;
     engine : Engine;
     camera : Camera

     cameraCube : CameraCube;

     constructor( engine: Engine, camera: Camera) {
        gThis = this;
        this.engine = engine;
        this.camera = camera;
        /**
         * Setup the scene and the camera
         */
        let scene: BABYLON.Scene = new BABYLON.Scene(engine.getBabylonEngine()); 
        this.scene = scene;
        scene.autoClear = false;
        let location = new BABYLON.Vector3(0, 0, 0)
        var camera2 = new BABYLON.UniversalCamera("UniversalCamera2", new BABYLON.Vector3(0, 0, 10), scene);
        camera2.setTarget(location);

        /**
         * setup the control cube  and control buttons
         * */
        let cc = new CameraCube(engine, scene);
        cc.mesh.setAbsolutePosition(new BABYLON.Vector3(7.2, 3.5, 0))
        this.cameraCube = cc;
        gui = GUI.AdvancedDynamicTexture.CreateFullscreenUI("UI");
        let plus = new ControlButton(gui, ButtonType.PLUS, this, engine, scene);
        let minus = new ControlButton(gui,ButtonType.MINUS, this, engine, scene);

        // Add a light
        const light2 = new BABYLON.PointLight('light2r', new BABYLON.Vector3(0, 1, 10), scene);

        
        scene.onPointerObservable.add((pointerInfo) => {
            //console.log(pointerInfo.pickInfo)
            switch (pointerInfo.type) {

                case BABYLON.PointerEventTypes.POINTERDOWN:
                    //console.log("POINTER DOWN on CameraControl");
                    //console.log(pointerInfo.pickInfo);
                    if (pointerInfo.pickInfo.hit == true) {
                      let id = pointerInfo.pickInfo.pickedMesh.id;
                      if (id == "CameraCube") { 
                        cc.setPickedSide(pointerInfo.pickInfo.faceId);
                        cc.setPicked(true);
                      }                       
                    }
                    break;
                case BABYLON.PointerEventTypes.POINTERUP:
                    //console.log("POINTER UP");
                    isTimeout = false;
                    cc.setPicked(false);
                break;
                case BABYLON.PointerEventTypes.POINTERMOVE:
                    if (cc.isPicked()) {
                        //console.log("POINTER MOVE "+pointerInfo.event.movementX+","+pointerInfo.event.movementY);
                       // cc.handleMove(pointerInfo.event.movementX,pointerInfo.event.movementY)
                        this.handleMove(pointerInfo.event.movementX,pointerInfo.event.movementY)
                    }
                break;
                case BABYLON.PointerEventTypes.POINTERWHEEL:
                  cameraDistance++;
                  console.log("POINTER WHEEL");
                break;
                case BABYLON.PointerEventTypes.POINTERPICK:
                    //console.log("POINTER PICK");
                    //cc.setPickedSide(pointerInfo.pickInfo.faceId);
                    //cc.setPicked(true);
                break;
                case BABYLON.PointerEventTypes.POINTERTAP:
                    //console.log("POINTER TAP");
                break;
                case BABYLON.PointerEventTypes.POINTERDOUBLETAP:
                    //console.log("POINTER DOUBLE-TAP on face "+pointerInfo.pickInfo.faceId);
                    cc.setPickedSide(pointerInfo.pickInfo.faceId);    
                    cc.setToPickedSide();   
                    this.setCameraToSide(cc.getPickedFace());       
                break;
            }
            });
     }

     getScene() : BABYLON.Scene {
         return this.scene;
     }

     zoomCamera(zoomIn : boolean) {
       console.log("zoom "+zoomIn);
       let d = 1;
       if (zoomIn) {
         cameraDistance++;
       } else {
         cameraDistance--;
         d = -1;
       }
       let vect : BABYLON.Vector3  = this.cameraCube.bmesh.getAbsolutePosition();

       vect._x += d;
       vect._y += d;
       vect._z += d;
       this.camera.setPosition(vect);
   
       //gThis.moveCameraFromControl(cameraAxis, cameraAngle, BABYLON.Space.LOCAL);
     }
     handleMove(dx: number, dy:number) {
       //console.log("dx:", dx, "dy",dy)
        let rx : boolean = Math.abs(dx) >= Math.abs(dy) ? true : false;
        //let rx : boolean = dx >= dy ? true : false;
        let rdx = UT.ToRad(dx);
        let rdy = UT.ToRad(dy);
        //rx = true
        //console.log(this.cameraCube.getPickedFace() + " "+rx+" "+rdx+" "+rdy)
        console.log(this.cameraCube.getPickedFace()+" "+rx+" dx:"+dx+" dy:"+dy);
        if (!rx) {
          //console.log(dx+","+dy)
        }
        var axis: BABYLON.Vector3;
        var amount = 0;
        switch (this.cameraCube.getPickedFace()) {
             case Side.Top:
                  if (rx) { 
                       axis = BABYLON.Axis.Z;
                       amount = rdx;
                       //this.mesh.rotate(BABYLON.Axis.Z, rdx,  BABYLON.Space.LOCAL)
                  } else {
                       axis = BABYLON.Axis.X;
                       amount = rdy;
                      //this.mesh.rotate(BABYLON.Axis.X, rdy,  BABYLON.Space.LOCAL)                   
                  }     
                 break;
             case Side.Bottom:
                  if (rx) { 
                       axis = BABYLON.Axis.Z;
                       amount = -rdx;
                      //this.mesh.rotate(BABYLON.Axis.Z, -rdx,  BABYLON.Space.LOCAL)
                  } else {
                       axis = BABYLON.Axis.X;
                       amount = rdy;
                      //this.mesh.rotate(BABYLON.Axis.X, rdy,  BABYLON.Space.LOCAL)                   
                  }     
                  break;
             case Side.Front:
                  if (rx) { 
                       axis = BABYLON.Axis.Y;
                       amount = -rdx;
                       //this.mesh.rotate(BABYLON.Axis.Y, -rdx,  BABYLON.Space.LOCAL)
                  } else {
                       axis = BABYLON.Axis.X;
                       amount = -rdy;
                       //this.mesh.rotate(BABYLON.Axis.X, rdy,  BABYLON.Space.LOCAL)                   
                  }     
                  break;
             case Side.Back:
                  if (rx) { 
                       axis = BABYLON.Axis.Y;
                       amount = -rdx;
                      //this.mesh.rotate(BABYLON.Axis.Y, -rdx,  BABYLON.Space.LOCAL)
                  } else {
                       axis = BABYLON.Axis.X;
                       amount = -rdy;
                       //this.mesh.rotate(BABYLON.Axis.X, -rdy,  BABYLON.Space.LOCAL)                   
                  }     
                  break;
             case Side.Left:
                  if (rx) { 
                       axis = BABYLON.Axis.Y;
                       amount = -rdx;
                       //this.mesh.rotate(BABYLON.Axis.Y, -rdx,  BABYLON.Space.LOCAL)
                  } else {
                       axis = BABYLON.Axis.Z;
                       amount = -rdy;
                       //this.mesh.rotate(BABYLON.Axis.Z, -rdy,  BABYLON.Space.LOCAL)                   
                  }     
                  break;
             case Side.Right:
                  if (rx) { 
                       axis = BABYLON.Axis.Y;
                       amount = -rdx;
                       //this.mesh.rotate(BABYLON.Axis.Y, -rdx,  BABYLON.Space.LOCAL)
                  } else {
                       axis = BABYLON.Axis.Z;
                       amount = -rdy;
                      //this.mesh.rotate(BABYLON.Axis.Z, -rdy,  BABYLON.Space.LOCAL)                   
                  }     
   
                  break;
        }
        cameraAngle += amount;
        cameraAxis = axis;
        this.cameraCube.mesh.rotate(axis, amount,BABYLON.Space.LOCAL );
        console.log(this.cameraCube.bmesh.getAbsolutePosition())
        this.moveCameraFromControl(axis, amount, BABYLON.Space.LOCAL);   

        //this.moveCameraFromControl(axis, cameraAngle, BABYLON.Space.LOCAL);        
     }
     setCameraToSide(side : Side) {
        var vector: BABYLON.Vector3;
        switch(side) {
          case Side.Top:
            vector = new BABYLON.Vector3(0, cameraDistance, 0);
            break;
          case Side.Bottom:
            vector = new BABYLON.Vector3(0, -cameraDistance, 0);
            break;
          case Side.Front:
            vector = new BABYLON.Vector3(0, 0, cameraDistance);
            break;
          case Side.Back:
            vector = new BABYLON.Vector3(0, 0, -cameraDistance);
            break;
          case Side.Left:
            vector = new BABYLON.Vector3(cameraDistance, 0, 0);
            break;
          case Side.Right:
            vector = new BABYLON.Vector3(-cameraDistance, 0, 0);
            break;
        }
        this.camera.setPosition(vector);
      }
 
      
  moveCameraFromControl(axis: BABYLON.Vector3, amount: number, space : BABYLON.Space ) {
    var x : number;
    var y : number;
    var z : number;
    //console.log("amount:"+amount, axis);
    switch (axis) {
      case BABYLON.Axis.Y:
        z = cameraDistance * Math.cos(amount);
        x = cameraDistance * Math.sin(amount);
        y = 0;
        break;
      case BABYLON.Axis.X:
        z = cameraDistance * Math.cos(amount);
        y = cameraDistance * Math.sin(amount);
        x = 0;
        break;
      case BABYLON.Axis.Z:
          x = cameraDistance * Math.cos(amount);
          y = cameraDistance * Math.sin(amount);
          z = 0;
          break;
  
    }
    //console.log("x:"+x+" y:"+y+" z:"+z);
    //this.camera.setPosition(new BABYLON.Vector3(this.camera.camera.position.x+x,this.camera.camera.position.y+y,this.camera.camera.position.z+z));
    let vect : BABYLON.Vector3  = this.cameraCube.bmesh.getAbsolutePosition();
    this.camera.setPosition(vect);
    //this.camera.setPosition(new BABYLON.Vector3(x,y,z));
  }
  }

 export {CameraControl}
