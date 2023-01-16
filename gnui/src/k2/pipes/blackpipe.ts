import {Part, PartType} from '../machine/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 1/9/20
 */
class BlackPipe extends Part {
  constructor(id: string, n: string, l: number, r: number,  scene: BABYLON.Scene) {
    super(id, n, PartType.BLACK_PIPE);
   // color.toArray
    let color = new BABYLON.Color3(0.3,0.3,0.3);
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
    const lmesh = BABYLON.Mesh.CreateLines(id, path, scene, true);
    lmesh.material = material;
    this.mesh.addChild(lmesh);
  }
}
export {BlackPipe};