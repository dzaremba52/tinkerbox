import * as BABYLON from 'babylonjs';
import {Part} from '../machine/part';
/**
 * Green River Software
 * don
 * 1/21/20
 */
class ConnectPoint {
  mesh: BABYLON.Mesh;
  color: BABYLON.Color3;
  material: BABYLON.StandardMaterial;
  constructor(parent: Part, scene: BABYLON.Scene) {
    this.color = new BABYLON.Color3(.5, .5, .5);
    this.material = new BABYLON.StandardMaterial('TextPlaneMaterial', scene);
    this.material.backFaceCulling = false;
    this.material.specularColor = this.color;
    this.material.ambientColor = this.color;
    this.material.diffuseColor = this.color;
    this.material.wireframe = true;

  }

  show() {
    this.mesh.isVisible = false;
  }
  hide() {
    this.mesh.isVisible = false;
  }
}
export {ConnectPoint};
