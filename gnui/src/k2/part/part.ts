import * as BABYLON from 'babylonjs';
import {Segment} from '../animation/segment'
import {Engine} from '../engine'
import {FieldDefinition} from './partdef'
import {Connection} from './connection'
/**
 * Green River Software
 * don
 * 1/9/20
 */
class Part {
  static scene: BABYLON.Scene;
  name: string;
  id: string;
  type: PartType;
  subType: string;
  mesh: BABYLON.Mesh;
  position: BABYLON.Vector3;
  rotation: BABYLON.Vector3 = null;
  color: BABYLON.Color3;
  textureFile : string;
  dimension : number[];
  hasSegment : boolean = false;
  children : Part[] = [];
  connections : Connection[] = [];
  locked: boolean = false;
  className : string;
  fields: FieldDefinition[];
  //scene: BABYLON.Scene;
  constructor(id: string, n: string, t: PartType) {
    this.name = n;
    this.type = t;
    this.id = id;
    this.dimension = [0,0,0,0,0,0];
    //this.scene = Engine.getEngine().scene;
  }
  getSegment() : Segment{
    return null;
  }
  toJSON() : Object{
    let jp = {};
    jp['type'] = PartType[this.type];
    jp['name'] = this.name;
    jp['id'] = this.id;
    jp['position'] = this.mesh.position;
    jp['rotation'] = this.mesh.rotation;
    jp['className'] = this.className;
    jp['fields'] = [];
    for (let field of this.fields) {
      let fd = {};
      fd['name'] = field.name;
      fd['htmlId'] = field.htmlId;
      fd['value'] = field.value;
      fd['type'] = field.type; 
      jp['fields'].push(fd);
    }
    return jp;
  }

  getArgs() {
    let args = [];
    for (let field of this.fields) {
      args.push(field.value)
    }
    return args;
  }
  onSelectStart() {
   console.log(this.name, 'onSelectStart');
   this.mesh.showBoundingBox = true;
  }
  addChild(part : Part) {
    this.children.push(part);
  }
  
  onSelectEnd() {
    console.log(this.name, 'onSelectEnd');
    this.mesh.showBoundingBox = false;
  }

  checkCollision(part) {
    if (this.mesh.intersectsMesh(part.mesh, true, true)) {
      console.log('intersects part ', part.name);
    }
  }
  getSize() : number {
    return this.dimension[0];
  }

  isLocked() : boolean {
    return this.locked;
  }
  
  dispose() {
    console.log("dispose of ",this.name, this.type, this.id)
    this.mesh.dispose();
  }
  setLocked(v: boolean) {
    this.locked = v;
  }
  setPosition(v : BABYLON.Vector3) {
    console.log("setPosition: ",v);
    this.position = v.clone();
    this.mesh.position = v;
  }

  setRotation(v : BABYLON.Vector3) {
    console.log("setRotation: ",v);
    this.rotation = v;
    this.mesh.rotation = v;
  }

  rotate(r: BABYLON.Vector3) {
    let v = this.rotation.add(r);
    this.rotation = v;
    this.mesh.rotation = v;
   // console.log('rotate',v)
  }

  getPosition() : BABYLON.Vector3 {
    return this.position;
  }

}

enum PartType {
  UNKOWN,

  AUTO_PEGGED_GEAR_H,
  AUTO_PEGGED_GEAR_V,
  AUTO_WOOD_AXEL,
  AUTO_WOOD_CRANK,
  AUTO_WOOD_CAM,

  FLOOR,
  WALL,
  STAIRS,
  WORKBENCH,
  WINDOW,
  DOOR,

  CUBOID,
  SPHERE,
  ROD,
  CONNECTOR,
  BEAM,
  BASE,
  COLUMN,
  METAL_ROD,
  METAL_BENT_ROD,
  METAL_ANGLE_IRON,
  METAL_FLAT_IRON,
  METAL_FLAT_IRON_CUT,
  METAL_CHANNEL_IRON,

  BUSHING,
  GEAR_WITH_CRANK,
  SPROCKET,
  SHAFT,
  BALLBEARING,

  COPPER_PIPE,
  BLACK_PIPE,
  COPPER_TEE,
  COPPER_ELBOW,
  COPPER_FLOOR_FLANGE,
  
  TWO_BY_X,
  QUARTER_BY_X,
  PLYWOOD,
  KATONSTRAIGHT,
  KATONCURVE,
  KATONTURNOUT,
  LINE,
  JOINT,
  RBS_STRAIGHT,
  RBS_CURVE,
  RBS_DROP,
  RBS_BALL,
  RBS_LOOP,
  RBS_SPIRAL,
  RBS_BUMPS,
  RBS_GATE_SWITCH,
  RBS_RR_SWITCH,
  RBS_FRAME_RECTANGLE,
  RBS_U_STARTER,
  RBS_TWO_LEVEL_STARTER
}

enum Direction {
  LEFT,
  RIGHT,
  UP,
  DOWN
}
export {Part, PartType,Direction};
