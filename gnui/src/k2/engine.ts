import * as BABYLON from 'babylonjs';
import * as K2 from './'
import {Camera} from './camera'
import {CameraControl} from './control/cameracontrol'
import {WorkPlane} from './control/workplane'
import { Connect6 } from './basic/connect6';
import { Part, PartType } from './part/part';
import PlaneRotationGizmo = BABYLON.PlaneRotationGizmo;
import { PartFactory } from './part/part.factory';
import { CreateSTL } from './STLExport';
import { Track } from './track/track';
import {Actor} from './animation/actor';
import { Animator } from './animation/animator';
import { AnimationEngine } from './animation/engine';
import {Machine, MachineType} from './machine/machine';
import {UT, Axis} from './utils'
import {Listener} from './listener' 
import {AutomataEngine} from './automata/engine/automataengine'
import {WoodCrank} from './automata/wood/woodcrank'
import {PeggedGearH} from './automata/wood/peggedgearh'

enum EngineState {
  STARTING,
  IDLE,
  RUNNING,
  STOPPED
}
/**
 * Green River Software
 * don
 * 1/9/21
 */
class Engine {
  private static instance: Engine = null;
  engine: BABYLON.Engine;
  canvas //: HTMLCanvasElement;
  gizmoMgr: BABYLON.GizmoManager;
  scene: BABYLON.Scene;
  cameraControl: CameraControl;
  selected: Part = null;
  lastSelected : Part = null;
  planeRotation: BABYLON.PlaneRotationGizmo;
  animationEngine: AnimationEngine;
  machine : Machine;
  k2camera : Camera;
  workPlane : WorkPlane;
  camera : BABYLON.Camera;
  startX : number = 0;
  startY : number = 0;
  startZ : number = 0;
  shiftKey: boolean = false;
  axis : string = "Y";
  state : EngineState = EngineState.IDLE;
  listeners  = [];
  image : any = null;

  public static getInstance(canvas): Engine {
    if (Engine.instance == null) {
      Engine.instance = new Engine(canvas);
    }
    return Engine.instance;
  }
  public static getEngine() : Engine
  {
    return Engine.instance;
  }
  
  
  private constructor(canvas) {//: HTMLCanvasElement) {
    this.canvas = canvas
    // TODO: can't default to daz
    this.machine = new Machine("default","0","dzaremba",MachineType.STATIC);
    this.engine = new BABYLON.Engine(this.canvas, true);
    
    // tslint:disable-next-line:prefer-const
    const theScene = this.createScene();
    this.scene = theScene;
 
    this.scene.registerBeforeRender(function () {
      AnimationEngine.getInstance().tick();
      AutomataEngine.getInstance().tick();
       
    });
  
   const theCameraControl = new CameraControl(this, this.k2camera);
   this.cameraControl = theCameraControl;
    this.workPlane = new WorkPlane(this, 60,5,Axis.Y,this.scene);


    //this.showAxis(100)

   // this.createAutomataScene(this.scene);
   //this.createBasic(this.scene);
    // Make the gizmo manager to handle objects
    
    /*
    this.gizmoMgr = new BABYLON.GizmoManager(theScene);
    this.gizmoMgr.positionGizmoEnabled = true;
    this.gizmoMgr.rotationGizmoEnabled = false;
    this.gizmoMgr.boundingBoxGizmoEnabled = true;
    this.gizmoMgr.scaleGizmoEnabled = false;
    this.gizmoMgr.onAttachedToMeshObservable.add((obj) => {
        this.setSelected(obj.metadata);
      });
*/
/*
    const utilLayer = new BABYLON.UtilityLayerRenderer(theScene);
    this.planeRotation = new PlaneRotationGizmo(new BABYLON.Vector3(0, 1, 0), BABYLON.Color3.FromHexString('#00b894'), utilLayer);
    // planeRotation.
    this.showAxis(100);
    this.scene.registerBeforeRender(function () {

      Engine.instance.animate();

    });
    */
    // tslint:disable-next-line:only-arrow-functions
    this.engine.runRenderLoop(function () {
      //this.animate();
      theScene.render();
     // this.animate();
      theCameraControl.getScene().render();
    });
  }

  createAutomataScene(scene) {
    //let crank = new WoodCrank('w1',"wood crank",1,15,scene);
    //let peg = new PeggedGearH("p1","pegged",12,1,12,1,4,scene)
  }
 addListener(l : Listener) {
   this.listeners.push(l);
 }

  setSelected(p: Part) {
    if (this.selected != null) {
      this.selected.onSelectEnd();
    }
  //  this.planeRotation.attachedMesh = p.mesh;
    this.selected = p;
    p.onSelectStart();
    let pos = this.selected.mesh.position;
    for (var l of this.listeners) {
      l.onSelect(p.id)
      l.onTranslate(pos.x, pos.y, pos.z)
    }
  }

  lockedSelected() {
    if (this.lastSelected != null) {
      this.lastSelected.setLocked(true);
    }
  }
  deleteSelected() {
    if (this.lastSelected != null) {
      this.machine.deletePart(this.lastSelected.name);
    }
  }

  setMachine(machine: Machine) {
    this.machine = machine;
  }
  createScene() {
    // tslint:disable-next-line:prefer-const
    let scene: BABYLON.Scene = new BABYLON.Scene(this.engine);
    scene.clearColor = new BABYLON.Color4(1, 1, 1);
    //this.k2camera = new Camera(this, this.scene);
    this.k2camera = this.createCamera(scene);
    // Add lights to the scene 
   //const light4 = new BABYLON.DirectionalLight("DirectionalLight", new BABYLON.Vector3(0, 0, 0), scene);
    const light1 = new BABYLON.HemisphericLight('light1', new BABYLON.Vector3(1,1, 0), scene);
    //const light1a = new BABYLON.HemisphericLight('light1', new BABYLON.Vector3(0, -12, 0), scene); 
   // const light2 = new BABYLON.PointLight('light2', new BABYLON.Vector3(0, 10, 0), scene);
   // const light3 = new BABYLON.PointLight('light3', new BABYLON.Vector3(0, -10, 0), scene);
    
   // const light4 = new BABYLON.DirectionalLight("DirectionalLight", new BABYLON.Vector3(0, -1, 0), scene);
    
    scene.onPointerObservable.add((pointerInfo) => {
      //console.log(pointerInfo.pickInfo)
      switch (pointerInfo.type) {

          case BABYLON.PointerEventTypes.POINTERDOWN:
              console.log("POINTER DOWN "+scene.pointerX+","+scene.pointerY);
              switch (this.axis) {
                  case ("X") :
                    this.startY = scene.pointerX;
                    this.startZ = scene.pointerY;
                    this.startX = 0;
                    break;
                  case ("Y") :
                    this.startX = scene.pointerX;
                    this.startZ = scene.pointerY;
                    this.startY = 0;
                    break;
                  case ("Z") :
                    this.startX = scene.pointerX;
                    this.startY = scene.pointerY;
                    this.startZ = 0;
                    break;
                }
               console.log(pointerInfo.pickInfo);
              if (pointerInfo.pickInfo.hit == true) {
                let id = pointerInfo.pickInfo.pickedMesh.id;
                console.log("picked id ="+id+" mesh="+pointerInfo.pickInfo.pickedMesh)  
                let part = this.machine.getPart(id);
                if (part != null && !part.isLocked()) {
                  this.setSelected(part);
                  console.log("found selected in machine")
                  this.k2camera.camera.detachControl() ;  
                } 
             
              }
              //let ray = scene.createPickingRay(scene.pointerX+187, scene.pointerY+40, BABYLON.Matrix.Identity(),this.camera ,true);
              //var hit = scene.pickWithRay(ray);
              //if (hit.hit) {
              //  console.log("hit "+hit.pickedMesh.id);
             // }
              break;
          case BABYLON.PointerEventTypes.POINTERUP:
              console.log("POINTER UP");
              if (this.lastSelected != null) {
                this.lastSelected.onSelectEnd();
              }
              this.lastSelected = this.selected;
              this.selected = null;
              this.k2camera.camera.attachControl(true);
 
          break;
          case BABYLON.PointerEventTypes.POINTERMOVE:
            //console.log("POINTER MOVE");
            this.handlePointerMove();
          break;
          case BABYLON.PointerEventTypes.POINTERWHEEL:

            //console.log("POINTER WHEEL");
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
              console.log("POINTER DOUBLE-TAP on face "+pointerInfo.pickInfo.faceId);
     
          break;
      }
      });

      scene.onKeyboardObservable.add((kbInfo) => {
        switch (kbInfo.type) {
          case BABYLON.KeyboardEventTypes.KEYDOWN:
            console.log("KEY DOWN: ", kbInfo.event.key);
            if ("Shift" == kbInfo.event.key) {
              this.shiftKey = true;
            }
            break;
          case BABYLON.KeyboardEventTypes.KEYUP:
            console.log("KEY UP: ", kbInfo.event.code);
            this.shiftKey = false;
            break;
        }
      });
    return scene;
  }

  handlePointerMove() {
    if (this.selected != null) {
      if (this.shiftKey) {
        this.rotateOnMove();
      } else {
        this.translateOnMove();
      }
    }
  }
  translateOnMove() {
    let dx = 0;
    let dy = 0;
    let dz = 0;
    let div = 10;
    //console.log(this.scene.pointerX, this.scene.pointerY)
    switch (this.axis) {
      case "X" :
        dy = (this.startY - this.scene.pointerX)/div;
        dz = -1*(this.startZ - this.scene.pointerY)/div; 
        this.startY  = this.scene.pointerX;
        this.startZ = this.scene.pointerY;
       break;
      case "Y" :
        dx = (this.startX - this.scene.pointerX)/div;
        dz = -1*(this.startZ - this.scene.pointerY)/div; 
        this.startX  = this.scene.pointerX;
        this.startZ = this.scene.pointerY;
        break;
      case "Z" :
        dx = (this.startX - this.scene.pointerX)/div;
        dy = -1*(this.startY - this.scene.pointerY)/div; 
        this.startX  = this.scene.pointerX;
        this.startY = this.scene.pointerY;
        break;
    }
//console.log(dx,dy,dz);
    let p = this.selected.mesh.position;
    let v = new BABYLON.Vector3(p.x+dx,p.y+dy,p.z+dz);
    this.selected.setPosition(v);

    for (var l of this.listeners) {
      l.onTranslate(v.x, v.y, v.z);
    }

  }
  showDefaultAxis() {
    this.showAxis(25);
  }
  showGrid(v : boolean) {
    this.workPlane.show(v);
  }
  showGridWithParams(v : boolean, dim : number, size: number, axis:Axis) {
    this.workPlane.showWithParams(v, dim, size,axis);
  }
  rotateOnMove() {
    let div = 10;
    let dx = (this.startX - this.scene.pointerX)/div;
    let dy = -1*(this.startY - this.scene.pointerY)/div;
    let rot: BABYLON.Vector3 = this.selected.mesh.rotation;
    console.log("mesh rotation: ",rot);
    let ra = 0.05;
    if (dx < 0) {
      ra = ra * -1;
    }
    rot.y = rot.y+ra;
    this.selected.mesh.rotation= rot;

  }
  createCamera(scene: BABYLON.Scene) {

    var camera = new K2.Camera(this, scene, this.canvas);
    /*
    var camera = new BABYLON.ArcRotateCamera("Camera", 0, 0, 10, new BABYLON.Vector3(0, 0, 0), scene);
    //camera.setPosition(new BABYLON.Vector3(20, 20, 40));
    camera.setPosition(new BABYLON.Vector3(0, 100, 0));
  
    camera.attachControl(this.canvas, true);

    camera.upperBetaLimit = (Math.PI / 2) * 0.99;
    */
    return camera;
 
  }
  createScene2() {
    // tslint:disable-next-line:prefer-const
    let scene: BABYLON.Scene = new BABYLON.Scene(this.engine);

    this.k2camera = new Camera(this, this.scene, this.canvas);

    // Add lights to the scene
    const light1 = new BABYLON.HemisphericLight('light1', new BABYLON.Vector3(1, 1, 0), scene);
    const light2 = new BABYLON.PointLight('light2', new BABYLON.Vector3(0, 1, -1), scene);

   
    scene.onPointerObservable.add((pointerInfo) => {
      //console.log(pointerInfo.pickInfo)
      switch (pointerInfo.type) {

          case BABYLON.PointerEventTypes.POINTERDOWN:
              //console.log("POINTER DOWN "+scene.pointerX+" "+scene.pointerY);
              if (pointerInfo.pickInfo.hit == true) {
              let id = pointerInfo.pickInfo.pickedMesh.id;
              console.log("picked id ="+id)   
              }
             /**  let ray = scene.createPickingRay(scene.pointerX, scene.pointerY, BABYLON.Matrix.Identity(),this.k2camera.camera ,true);
              var hit = scene.pickWithRay(ray);
              if (hit.hit) {
                console.log("hit "+hit.faceId);
              }
              */
              /**
              console.log(pointerInfo.pickInfo);
              if (pointerInfo.pickInfo.hit == true) {
                let id = pointerInfo.pickInfo.pickedMesh.id;
                console.log("picked id ="+id)                    
              }
              */
              break;
          case BABYLON.PointerEventTypes.POINTERUP:
              //console.log("POINTER UP");

          break;
          case BABYLON.PointerEventTypes.POINTERMOVE:
            //console.log("POINTER MOVE");
          break;
          case BABYLON.PointerEventTypes.POINTERWHEEL:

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
              console.log("POINTER DOUBLE-TAP on face "+pointerInfo.pickInfo.faceId);
     
          break;
      }
      });
    return scene;
  }

  captureScreen() {
    let pos = new BABYLON.Vector3(-80,80,80);
    this.k2camera.setPosition(pos)
    BABYLON.Tools.CreateScreenshotUsingRenderTarget(this.engine, this.k2camera.camera,300,this.captureCallback); 
  }

  captureCallback(data)  {
    Engine.getEngine().image = data;
  }
  getCamera() : Camera {
    return this.k2camera;
  }

  getBabylonEngine() : BABYLON.Engine {
    return this.engine;
  }

 

  getScene() : BABYLON.Scene{
    return this.scene;
  }
  newMachine(name: string, uid: string, userId: string, type: MachineType) : Machine {
    console.log("new machine");
   // this.removeMachine();
    console.log("machine removed")
    //this.scene.dispose();
    this.machine.dispose();
    this.machine = new Machine(name, uid, userId, type);
    return this.machine;
  }

  removeMachine() {
    //this.machine.dispose();
    console.log("removeMachine")
    AutomataEngine.getInstance().removeMotors();
 //   while(this.scene.meshes.length) {
  //   const mesh = this.scene.meshes[0]
 //     console.log("remove mesh "+mesh.id)
  //   mesh.dispose();
//      }

   for(var i=0;i<this.scene.meshes.length;i++){
    console.log('removing mesh '+this.scene.meshes[i])    
   //   this.scene.meshes[i].dispose();
    // this.scene.meshes[i] = null;
    }
   // for (let i = 0; i < this.scene.meshes.length; i++) {
    //  this.scene.meshes[i].dispose();
   // }

   
   // this.scene.dispose()
   //this.engine.dispose();
  }

  loadMachineFromJSONs(data: Object) {
    let parts = data['parts'];
    let mname = data['machineName']
    let mtype = data['type']
    let uid = data['id']

    console.log("load machine from json")
    //this.machine.dispose();
    console.log(mname,mtype,uid)
    this.machine = new Machine(mname, uid, "",mtype);

    if (parts != null) {
      //console.log("num parts", parts.length);
      parts.forEach((p) => {

        if (!p.hasOwnProperty('REM')) {
          console.log("Load:",p)
          let part = PartFactory.createPartFromObject(p, this.scene);
          if (part != null) {
            this.machine.addPart(part);
          }
        }
      })

    }
    let grades = data['grades'];
    if (grades != null) {
      grades.forEach((g) => {
        if (!g.hasOwnProperty('REM')) {
          let ga = g['grade'];
          let gindex = 0;
          while (gindex < ga.length - 1) {
            let tid = mname + "." + ga[gindex];
            let grade = parseInt(ga[gindex + 1]);
            console.log('Grading ', tid, tid, grade);
            let track = <Track>this.machine.getPart(tid);
            if (track == null) {
              console.log('Error: cant find part', tid);
              return
            }
            track.grade = grade;
            gindex += 2;
          }
        }
      })
    }
    let connects = data['connections'];
    if (connects != null) {
      console.log('connects', connects.length);
      connects.forEach((c) => {
        if (!c.hasOwnProperty('REM')) {
          let ca = c['connect'];
          let tindex = 0;
          while (tindex < ca.length - 1) {
            let to = UT.getNameAndIndex(mname, ca[tindex]);
            let from = UT.getNameAndIndex(mname, ca[tindex + 1]);
            console.log(to, from);
            let p1 = this.machine.getPart(to.name);
            if (p1 == null) {
              console.log('Error: can find part', to.name);
              return;
            }
            let p2 = this.machine.getPart(from.name);
            if (p2 == null) {
              console.log('Error: can find part', from.name);
              return;
            }
            p1.addChild(p2);
            if (p1 instanceof Track) {
              let j1 = new K2.TrackJoiner(<Track>p1, to.index);
              let j2 = new K2.TrackJoiner(<Track>p2, from.index);
              j1.joinWith(j2);
            }
            tindex += 2;

          }
        }
      })
    }
    let animators = data['animators']
    if (animators != null) {
      console.log('animators', animators.length);
      animators.forEach((a) => {
        if (!a.hasOwnProperty("REM")) {
          console.log("Animator",a, a['model'], a['startAt']);
          //let p = this.machine.getPart(mname + "." + a['model']);
          let p = this.machine.getPart(a['model']);
          let movable = new Actor(p);
          console.log("creating actor")
          console.log(movable)
          console.log(movable.part)
          //let startAt = this.machine.getPart(mname+"."+a['startAt']) as Part;
          let startAt = this.machine.getPart(a['startAt']) as   Part;
          console.log(startAt)
          let animator = new Animator(a["name"], this.machine, movable, startAt);
          AnimationEngine.getInstance().addAnimator(animator);
          console.log(p)
        }
      })
    }

  }


  createBasic(scene) {
    // const cuboid = new Cuboid('c1', 4, new BABYLON.Color3(.5, 0.0, 0), scene);
    const rod = new K2.Rod("r1",'r1', 9, 0.4, new BABYLON.Color3(.1, 0.9, 0), scene);
    rod.mesh.position = new BABYLON.Vector3(0, 4, 0);
    const ncube = new K2.NumberCube("n",'n1', 5, scene);
    ncube.mesh.position.z = 10;
    rod.mesh.position.x = 10;

    //const beam = new Beam('1','beam',20,'#FF0000',scene)
    // tslint:disable-next-line:only-arrow-functions
    //  ncube.mesh.onAfterWorldMatrixUpdateObservable.add(function(info) {
    //   console.log(info.rotationQuaternion);
    //   cuboid.mesh.rotationQuaternion = info.rotationQuaternion;
    //    rod.mesh.rotationQuaternion = info.rotationQuaternion;
    //  });

  //  const cc = new Connect6('c1', 2, 0.4, new BABYLON.Color3(.5, 0.0, 0), scene);
    // tslint:disable-next-line:only-arrow-functions
   // cc.mesh.onAfterWorldMatrixUpdateObservable.add(function (info) {
      // cc.updateConnectors();
     // cc.checkCollision(rod);
   // });

  }
  showAxis(size: number) {
    const axisX = BABYLON.Mesh.CreateLines('axisX', [
      BABYLON.Vector3.Zero(), new BABYLON.Vector3(size, 0, 0), new BABYLON.Vector3(size * 0.95, 0.05 * size, 0),
      new BABYLON.Vector3(size, 0, 0), new BABYLON.Vector3(size * 0.95, -0.05 * size, 0)
    ], this.scene);
    axisX.color = new BABYLON.Color3(1, 0, 0);
    axisX.isPickable = false;
    const xChar = this.makeTextPlane('X', 'red', size / 10);
    xChar.position = new BABYLON.Vector3(0.9 * size, -0.05 * size, 0);
    const axisY = BABYLON.Mesh.CreateLines('axisY', [
      BABYLON.Vector3.Zero(), new BABYLON.Vector3(0, size, 0), new BABYLON.Vector3(-0.05 * size, size * 0.95, 0),
      new BABYLON.Vector3(0, size, 0), new BABYLON.Vector3(0.05 * size, size * 0.95, 0)
    ], this.scene);
    axisY.color = new BABYLON.Color3(0, 1, 0);
    axisY.isPickable = false;
    const yChar = this.makeTextPlane('Y', 'green', size / 10);
    yChar.position = new BABYLON.Vector3(0, 0.9 * size, -0.05 * size);
    const axisZ = BABYLON.Mesh.CreateLines('axisZ', [
      BABYLON.Vector3.Zero(), new BABYLON.Vector3(0, 0, size), new BABYLON.Vector3(0, -0.05 * size, size * 0.95),
      new BABYLON.Vector3(0, 0, size), new BABYLON.Vector3(0, 0.05 * size, size * 0.95)
    ], this.scene);
    axisZ.color = new BABYLON.Color3(0, 0, 1);
    axisZ.isPickable = false;
    const zChar = this.makeTextPlane('Z', 'blue', size / 10);
    zChar.position = new BABYLON.Vector3(0, 0.05 * size, 0.9 * size);
  }

  makeTextPlane(text: string, color: string, size: number) {
    const dynamicTexture = new BABYLON.DynamicTexture('DynamicTexture', 50, this.scene, true);
    dynamicTexture.hasAlpha = true;
    dynamicTexture.drawText(text, 5, 40, 'bold 36px Arial', color, 'transparent', true);
    const plane = BABYLON.Mesh.CreatePlane('TextPlane', size, this.scene, true);
    const material = new BABYLON.StandardMaterial('TextPlaneMaterial', this.scene);
    material.backFaceCulling = false;
    material.specularColor = new BABYLON.Color3(0, 0, 0);
    material.diffuseTexture = dynamicTexture;
    plane.material = material;
    plane.isPickable = false;
    return plane;

  }

  getMachineSTL(name: String): string {
    let meshes: BABYLON.Mesh[] = [];
    for (let value of this.machine.getParts().values()) {
      meshes.push(value.mesh)
    }
    return CreateSTL.exportSTL(name, meshes);
  }

}

export { Engine, EngineState };
