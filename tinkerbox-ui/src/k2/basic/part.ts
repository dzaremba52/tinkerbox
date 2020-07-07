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
  size: number;
  radius : number;
  color: BABYLON.Color3;
  constructor(n: string, t: PartType) {
    this.name = n;
    this.type = t;
  }

  onSelectStart() {
   console.log(this.name, 'onSelectStart');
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
    return this.size;
  }
}

enum PartType {
  UNKOWN,
  CUBOID,
  SPHERE,
  ROD,
  CONNECTOR,
  BEAM,
  COLUMN,
  METAL_ROD,
  GEAR_WITH_CRANK
}
export {Part, PartType};
