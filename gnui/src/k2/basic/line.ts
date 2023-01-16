import {Part, PartType} from '../machine/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 1/9/20
 */
class Line extends Part {
  constructor(id: string, n: string, from: BABYLON.Vector3, to: BABYLON.Vector3, color: BABYLON.Color3, scene: BABYLON.Scene) {
    super(id, n, PartType.LINE);
    color.toArray

    const material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;

    let path = [];
    path.push(from);
    path.push(to);
    this.mesh = BABYLON.Mesh.CreateLines(id, path, scene, true);
    
    this.mesh.material = material;

  }
}
export {Line};