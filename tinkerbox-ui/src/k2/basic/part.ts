import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 1/9/20
 */
class Part {
  name: string;
  type: PartType;
  mesh: BABYLON.Mesh;
  translate : BABYLON.Vector3;
  color: BABYLON.Color3;
  textureFile : string;
  dimension : number[];
  hasSegment : boolean = false;
  children : Part[] = [];
  constructor(n: string, t: PartType) {
    this.name = n;
    this.type = t;
    this.dimension = [0,0,0,0,0,0];
  }

  onSelectStart() {
   console.log(this.name, 'onSelectStart');
  }
  addChild(part : Part) {
    this.children.push(part);
  }
  
  onSelectEnd() {
    console.log(this.name, 'onSelectEnd');
  }

  checkCollision(part) {
    if (this.mesh.intersectsMesh(part.mesh, true, true)) {
      console.log('intersects part ', part.name);
    }
  }
  getSize() : number {
    return this.dimension[0];
  }

  setTranslate(v : BABYLON.Vector3) {
    this.translate = v;
    this.mesh.position = v;
    console.log('setTranslate',v)
  }

}

enum PartType {
  UNKOWN,
  CUBOID,
  SPHERE,
  ROD,
  CONNECTOR,
  BEAM,
  BASE,
  COLUMN,
  METAL_ROD,
  GEAR_WITH_CRANK,
  ANGLE_IRON,
  FLAT_IRON,
  SPROCKET,
  SHAFT,
  BALLBEARING,
  COPPER_PIPE,
  BLACK_PIPE,
  COPPER_TEE,
  COPPER_ELBOW,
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
  RBS_BALL,
  RBS_LOOP,
  RBS_SPIRAL
}
export {Part, PartType};
