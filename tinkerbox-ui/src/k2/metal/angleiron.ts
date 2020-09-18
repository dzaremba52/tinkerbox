import {Part, PartType} from '../basic/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 1/9/20
 */
class AngleIron extends Part {
  constructor(n: string, w: number, h: number, d: number, scene: BABYLON.Scene) {
    super(n, PartType.METAL_ROD);
   // color.toArray
    let color = new BABYLON.Color3(0.75,0.75,0.75);
    console.log("AngleIron",w,h,d);
        
    this.mesh = BABYLON.MeshBuilder.CreateBox(n, {height: h, width: w, depth: d*10});
  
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
export {AngleIron};