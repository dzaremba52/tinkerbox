import * as BABYLON from 'babylonjs';
import * as K2 from './'
import { Connect6 } from './basic/connect6';
import { Part, PartType } from './basic/part';
import PlaneRotationGizmo = BABYLON.PlaneRotationGizmo;
import { PartFactory } from './part.factory';
import { CreateSTL } from './STLExport';
import { TrackJoiner } from './track/trackjoiner'
import { Track } from './track/track';
import { Joint } from './track/joint';
import { tick } from '@angular/core/testing';
import { RBSEngine } from './rbs/engine/engine'
import { Movable } from './rbs/engine/moveable'
import { Animator } from './rbs/engine/animator'
import { Path } from './rbs/engine/path'
import { RBSPart } from './rbs/parts/rbspart'
import { RBSStraight } from './rbs/parts/straight'
import {Machine} from './basic/machine';

/**
 * Green River Software
 * don
 * 1/9/20
 */
class Engine {
  private static instance: Engine = null;
  engine: BABYLON.Engine;
  canvas //: HTMLCanvasElement;
  gizmoMgr: BABYLON.GizmoManager;
  scene: BABYLON.Scene;
  selected: Part = null;
  planeRotation: BABYLON.PlaneRotationGizmo;
  parts: Map<string, Part> = new Map<string, Part>();
  camera: BABYLON.Camera;
  static rbsEngine: RBSEngine = null;
  machine : Machine;

  public static getInstance(canvas): Engine {
    if (Engine.instance == null) {
      Engine.instance = new Engine(canvas);
      this.rbsEngine = RBSEngine.getInstance();
    }
    return Engine.instance;
  }
  private constructor(canvas) {//: HTMLCanvasElement) {
    this.canvas = canvas;
    this.machine = new Machine();
    this.engine = new BABYLON.Engine(this.canvas, true);

    // tslint:disable-next-line:prefer-const
    const theScene = this.createScene();
    this.scene = theScene;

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
    const utilLayer = new BABYLON.UtilityLayerRenderer(theScene);
    this.planeRotation = new PlaneRotationGizmo(new BABYLON.Vector3(0, 1, 0), BABYLON.Color3.FromHexString('#00b894'), utilLayer);
    // planeRotation.
    this.showAxis(100);
    this.scene.registerBeforeRender(function () {

      Engine.instance.animate();

    });
    // tslint:disable-next-line:only-arrow-functions
    this.engine.runRenderLoop(function () {
      // this.animate();
      theScene.render();
    });
  }

  animate() {
    if (Engine.rbsEngine != null) {
      Engine.rbsEngine.step(false);
    }
  }

  setSelected(p: Part) {
    if (this.selected != null) {
      this.selected.onSelectEnd();
    }
    this.planeRotation.attachedMesh = p.mesh;
    this.selected = p;
    p.onSelectStart();
    for (const part of this.parts) {
      // if (part !== p) {
      p.checkCollision(part);
      // }
    }
  }
  createScene() {
    // tslint:disable-next-line:prefer-const
    let scene: BABYLON.Scene = new BABYLON.Scene(this.engine);

    var camera = new BABYLON.ArcRotateCamera('Camera', Math.PI / 2, Math.PI / 2, 4, new BABYLON.Vector3(0, 0, 0), scene);
    camera.speed = 100.1;
    camera.setPosition(new BABYLON.Vector3(0, 10, 0));
    camera.lowerRadiusLimit = 2;
    camera.minZ = 0.1;
    // const camera = new BABYLON.ArcRotateCamera('Camera', 0, 0, 10, new BABYLON.Vector3(0, 0, 0), scene);
    //  camera.attachControl(this.canvas, true);



    var camera2 = new BABYLON.UniversalCamera("UniversalCamera", new BABYLON.Vector3(0, 0, 10), scene);
    camera2.setTarget(BABYLON.Vector3.Zero());


    camera.attachControl(this.canvas, true);
    //camera.wheelPrecision = 10;
    //camera.inputs.attached.keyboard.speed = 3;

    this.camera = camera;
    // Add lights to the scene
    const light1 = new BABYLON.HemisphericLight('light1', new BABYLON.Vector3(1, 1, 0), scene);
    const light2 = new BABYLON.PointLight('light2', new BABYLON.Vector3(0, 1, -1), scene);


    scene.onPointerDown = function (evt, pickResult) {
      console.log('down at', scene.pointerX, scene.pointerY, evt.clientX, evt.clientY);
      //console.log('pickresult', pickResult);
      let spick = scene.pick(evt.clientX, evt.clientY);
      console.log('scene pick', spick);
      let ray = scene.createPickingRay(scene.pointerX, scene.pointerY, BABYLON.Matrix.Identity(), this.camera);
      let hit = scene.pickWithRay(ray);
      if (hit.pickedMesh) {
        console.log('Hit', hit.pickedMesh);
      }
    }
    return scene;
  }

  setCameraPosition(p: BABYLON.Vector3) {
    this.camera.position = p;
  }
  setCameraDirection(p: BABYLON.Vector3) {
    let targetCamera = <BABYLON.TargetCamera>this.camera;
    targetCamera.cameraDirection = p;
  }
  getCamera() {
    return this.camera;
  }




  addPart(part: Part) {
    this.parts.set(part.name, part);
  }

  getPart(name: string): Part {
    let p = this.parts.get(name);
    return p;
  }
  newMachine() {
    this.parts.forEach((p) => { p.mesh.dispose() });
    this.parts = new Map<string, Part>();

  }

  getMachineJSON(user: String, machineName: String): Object {
    let parts = [];
    this.parts.forEach((p) => {
      console.log("part ", p);
      let jp = {};
      jp['type'] = PartType[p.type];
      jp['name'] = p.name;
      jp['position'] = p.mesh.position;
      jp['euler'] = p.mesh.rotation;
      jp['rotation'] = p.mesh.rotationQuaternion;
      jp['dimension'] = p.dimension;
      jp['color'] = p.color;
      jp['textureFile'] = p.textureFile;
      parts.push(jp);
      // parts.push({'type':PartType[p.type], "name":p.name})
    })
    let machine = { machineName: machineName, userId: user, parts: parts };
    console.log(JSON.stringify(machine));
    //return JSON.stringify(machine);
    return machine;
  }

  loadMachineFromJSON(data: Object) {
    let parts = data['parts'];
    let mname = data['machineName']
    let mtype = data['type']
    let path: Path = null;
    if (mtype == "RBS") {
      path = new Path();
    }
    if (parts != null) {
      console.log("num parts", parts.length);
      parts.forEach((p) => {

        if (!p.hasOwnProperty('REM')) {
          let part = PartFactory.createPartFromObject(p, this.scene);
          if (part != null) {
            if (!part.name.includes(mname)) {
              part.name = mname + '.' + part.name
            }
            console.log(part.name)
            if (part.hasSegment && path != null) {
              path.appendSegment((<RBSStraight>part).getSegment())
            }
            this.addPart(part);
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
            let track = <Track>this.getPart(tid);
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
            let to = K2.TrackJoiner.getNameAndIndex(mname, ca[tindex]);
            let from = K2.TrackJoiner.getNameAndIndex(mname, ca[tindex + 1]);
            console.log(to, from);
            let p1 = this.getPart(to.name);
            if (p1 == null) {
              console.log('Error: can find part', to.name);
              return;
            }
            let p2 = this.getPart(from.name);
            if (p2 == null) {
              console.log('Error: can find part', from.name);
              return;
            }
            let j1 = new K2.TrackJoiner(<Track>p1, to.index);
            let j2 = new K2.TrackJoiner(<Track>p2, from.index);
            j1.joinWith(j2);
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
          console.log(a, a['model']);
          let p = this.getPart(mname + "." + a['model']);
          let movable = new Movable(p)
          let animator = new Animator(a["name"], path, movable, 10);
          Engine.rbsEngine.addAnimator(animator);
          console.log(p)
        }
      })
    }

  }


  createBasic(scene) {
    // const cuboid = new Cuboid('c1', 4, new BABYLON.Color3(.5, 0.0, 0), scene);
    const rod = new K2.Rod('r1', 9, 0.4, new BABYLON.Color3(.1, 0.9, 0), scene);
    rod.mesh.position = new BABYLON.Vector3(0, 10, 10);
    // const ncube = new NumberCube('n1', 5, scene);
    // ncube.mesh.position.z = 10;
    // rod.mesh.position.x = 10;
    // tslint:disable-next-line:only-arrow-functions
    //  ncube.mesh.onAfterWorldMatrixUpdateObservable.add(function(info) {
    //   console.log(info.rotationQuaternion);
    //   cuboid.mesh.rotationQuaternion = info.rotationQuaternion;
    //    rod.mesh.rotationQuaternion = info.rotationQuaternion;
    //  });

    const cc = new Connect6('c1', 2, 0.4, new BABYLON.Color3(.5, 0.0, 0), scene);
    // tslint:disable-next-line:only-arrow-functions
    cc.mesh.onAfterWorldMatrixUpdateObservable.add(function (info) {
      // cc.updateConnectors();
      cc.checkCollision(rod);
    });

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
    for (let value of this.parts.values()) {
      meshes.push(value.mesh)
    }
    return CreateSTL.exportSTL(name, meshes);
  }

}

export { Engine };
