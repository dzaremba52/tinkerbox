import {Part, PartType} from '../machine/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 1/9/20
 */
class AngleIron extends Part {
  mesh2: BABYLON.Mesh;
  constructor(id: string, n: string, w: number, h: number, d: number, scene: BABYLON.Scene) {
    super(id, n, PartType.METAL_ANGLE_IRON);
   // color.toArray
    let color = new BABYLON.Color3(0.75,0.75,0.75);
    // console.log("AngleIron",w,h,d);
    this.dimension[0] = w;
    this.dimension[1] = h;
    this.dimension[2] = d;       
    this.mesh = BABYLON.MeshBuilder.CreateBox(id, {height: h, width: w, depth: d});
  
    this.color = color;
    const material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;
    this.mesh.material = material;
    scene.addMesh(this.mesh);
    this.mesh.metadata = this;

    this.mesh2 = BABYLON.MeshBuilder.CreateBox(n, {height: h, width: w, depth: d});
    this.mesh2.rotation = new BABYLON.Vector3(0,0,1.5707);
    this.mesh2.position = new BABYLON.Vector3(((-w/2)+(h/2)),(w/2),0);
    this.mesh2.material = material;
    this.mesh.addChild(this.mesh2);
 

    const path = [];
    path.push(this.mesh.position);
    path.push(this.mesh.up);
    const lmesh = BABYLON.Mesh.CreateLines('lines', path, scene, true);
    lmesh.material = material;
    //this.mesh.addChild(lmesh);
  }
}
export {AngleIron};