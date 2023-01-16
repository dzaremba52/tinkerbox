import {Part, PartType} from '../machine/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 1/9/20
 */
class ChannelIron extends Part {
  mesh2: BABYLON.Mesh;
  mesh3: BABYLON.Mesh;
  constructor(id: string, n: string, w: number, h: number, d: number, h2: number,scene: BABYLON.Scene) {
    super(id, n, PartType.METAL_CHANNEL_IRON);
    let color = new BABYLON.Color3(0.75,0.75,0.75);
    //console.log("ChannelIron",w,h,d);
    this.dimension[0] = w;
    this.dimension[1] = h;
    this.dimension[2] = d;  
    this.dimension[3] = h2;     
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

    this.mesh2 = BABYLON.MeshBuilder.CreateBox(n, {height: h, width: h2, depth: d});
    this.mesh2.rotation = new BABYLON.Vector3(0,0,1.5707);
    this.mesh2.position = new BABYLON.Vector3(((-w/2)+(h/2)),(h2/2),0);
    this.mesh2.material = material;
    this.mesh.addChild(this.mesh2);
 
    this.mesh3 = BABYLON.MeshBuilder.CreateBox(n, {height: h, width: h2, depth: d});
    this.mesh3.rotation = new BABYLON.Vector3(0,0,1.5707);
    this.mesh3.position = new BABYLON.Vector3(((w/2)-(h/2)),(h2/2),0);
    this.mesh3.material = material;
    this.mesh.addChild(this.mesh3);

    const path = [];
    path.push(this.mesh.position);
    path.push(this.mesh.up);
    const lmesh = BABYLON.Mesh.CreateLines('lines', path, scene, true);
    lmesh.material = material; 
 
  }
}
export {ChannelIron};