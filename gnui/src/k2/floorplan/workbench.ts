import {Part, PartType} from '../machine/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 10/20/20
 */
class WorkBench extends Part {
  default_image = "./assets/concrete2.jpg"
  constructor(id: string, n: string, subtype: string, w: number, h: number, d: number, scene: BABYLON.Scene) {
    super(id, n, PartType.WORKBENCH);

    this.dimension[0] = w;
    this.dimension[1] = h;
    this.dimension[2] = d;       
    this.mesh = BABYLON.MeshBuilder.CreateBox(id, {height: h, width: w, depth: d});
    this.mesh.visibility = 0;

    if (subtype == "WOOD") {
        this.create_wood(scene);
    } else {
        this.create_wood(scene);
    }
  
    scene.addMesh(this.mesh);
    this.mesh.metadata = this;
  
 
  }
  create_wood(scene: BABYLON.Scene) {
    let color = BABYLON.Color3.FromHexString("#a68064");
    this.color = color;
    const material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;

    let mesh = BABYLON.MeshBuilder.CreateBox("t1", {height: 2, width:  this.dimension[0], depth:  this.dimension[2]});
    mesh.position = new BABYLON.Vector3(0,this.dimension[1],0)
    mesh.material = material;
    this.mesh.addChild(mesh);

    mesh = BABYLON.MeshBuilder.CreateBox("l1", {height: this.dimension[1], width: 3.75, depth:  3.5});
    mesh.rotation = new BABYLON.Vector3(0,1.57,0)
    mesh.position = new BABYLON.Vector3((this.dimension[0]/2)-2,this.dimension[1]/2,(this.dimension[2]/2)-2)
    mesh.material = material;
    this.mesh.addChild(mesh);


    mesh = BABYLON.MeshBuilder.CreateBox("l2", {height: this.dimension[1], width: 3.75, depth:  3.5});
    mesh.rotation = new BABYLON.Vector3(0,1.57,0)
    mesh.position = new BABYLON.Vector3(-1*(this.dimension[0]/2)+2,this.dimension[1]/2,(this.dimension[2]/2)-2)
    mesh.material = material;
    this.mesh.addChild(mesh);

    mesh = BABYLON.MeshBuilder.CreateBox("l3", {height: this.dimension[1], width: 3.75, depth:  3.5});
    mesh.rotation = new BABYLON.Vector3(0,1.57,0)
    mesh.position = new BABYLON.Vector3((this.dimension[0]/2)-2,this.dimension[1]/2,-1*(this.dimension[2]/2)+2)
    mesh.material = material;
    this.mesh.addChild(mesh);

    mesh = BABYLON.MeshBuilder.CreateBox("l4", {height: this.dimension[1], width: 3.75, depth:  3.5});
    mesh.rotation = new BABYLON.Vector3(0,1.57,0)
    mesh.position = new BABYLON.Vector3(-1*(this.dimension[0]/2)+2,this.dimension[1]/2,-1*(this.dimension[2]/2)+2)
    mesh.material = material;
    this.mesh.addChild(mesh);
        
  }
  create_metal(scene: BABYLON.Scene) {

  }
}
export {WorkBench};