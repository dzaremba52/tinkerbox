import * as BABYLON from 'babylonjs';
import {ConnectPoint} from '../basic/connectpoint';
import {Part} from '..';
;
/**
 * Green River Software
 * don
 * 1/21/20
 */

class ColumnConnect extends ConnectPoint {

  constructor(parent: Part, scene: BABYLON.Scene, size: number, index: number, position: BABYLON.Vector3) {
    super(parent, scene);
    this.mesh = BABYLON.MeshBuilder.CreateBox('cc', {size}, scene);
    this.mesh.position = position;
    this.mesh.material = this.material;
    parent.mesh.addChild(this.mesh);
  }
}
export {ColumnConnect};
