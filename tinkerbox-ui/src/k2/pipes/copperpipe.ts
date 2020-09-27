import {Part, PartType} from '../basic/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 1/9/20
 */
class CopperPipe extends Part {
  constructor(n: string, l: number, r: number,  scene: BABYLON.Scene) {
    super(n, PartType.COPPER_PIPE);
   // color.toArray
    let color = new BABYLON.Color3(0.72,0.45,0.20);
        // @ts-ignore
    this.mesh = BABYLON.Mesh.CreateCylinder(n, l, r, r);
    this.dimension[0] = l;
    this.dimension[1] = r;
    this.color = color;
    const material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;
    this.mesh.material = material;
    scene.addMesh(this.mesh);
    this.mesh.metadata = this;
    const path = [];
    path.push(this.mesh.position);
    path.push(this.mesh.up);
    const lmesh = BABYLON.Mesh.CreateLines('lines', path, scene, true);
    lmesh.material = material;
    this.mesh.addChild(lmesh);
  }
}
export {CopperPipe};