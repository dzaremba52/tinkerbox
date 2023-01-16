/**
 * Green River Software
 * don
 * 1/9/20
 */
import {Part, PartType} from '../machine/part';
import * as BABYLON from 'babylonjs';

class Cuboid extends Part {
  constructor(id: string, n: string, s: number, color: BABYLON.Color3, scene: BABYLON.Scene) {
    super(id, n, PartType.CUBOID);
    this.mesh = BABYLON.Mesh.CreateBox(this.id, s);
    const material = new BABYLON.StandardMaterial('TextPlaneMaterial', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;
    this.mesh.material = material;
    scene.addMesh(this.mesh);
  }
}

export {Cuboid};

