import { Part, PartType } from '../part/part';
import * as BABYLON from 'babylonjs';
import { ColumnConnect } from './columnconnect';
import {UT} from '../utils'
/**
 * Green River Software
 * don
 * 1/9/20
 */
class Column extends Part {
  points: ColumnConnect[] = [];
  constructor(id: string, n: string, height: number, color: string,  scene: BABYLON.Scene) {
    super(id,n, PartType.COLUMN);
    this.dimension[0] = height;

    console.log("Column",color,height,scene)
    this.color = UT.getColorFromObject(color)
 
    const w = 0.26;
    const d = 0.26;
    const h = height;
    const rh = height -0.5;
    const rd = 0.1;
    const rw = 0.2;
    const zdx = 0.1;
    console.log('height', h);
    const box = BABYLON.MeshBuilder.CreateBox(id, { height: h, width: w, depth: d },scene);
    const material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = this.color;
    material.ambientColor = this.color;
    material.diffuseColor = this.color;
    box.material = material;
    box.metadata = this;

    const rbox = BABYLON.MeshBuilder.CreateBox(id, { height: rh, width: rw, depth: rd },scene);
    rbox.position = new BABYLON.Vector3(0, 0, -zdx);
    let subCSG = BABYLON.CSG.FromMesh(rbox);
    // scene.addMesh(rbox);

    let finalCSG = BABYLON.CSG.FromMesh(box);
    finalCSG = finalCSG.subtract(subCSG);
    rbox.position = new BABYLON.Vector3(0, 0, zdx);
    subCSG = BABYLON.CSG.FromMesh(rbox);
    finalCSG = finalCSG.subtract(subCSG);

    scene.removeMesh(rbox);
    scene.removeMesh(box);
    this.mesh = finalCSG.toMesh(id, material, scene, true);
    this.mesh.metadata = this;
    scene.addMesh(this.mesh)
    //  this.points.push(new ColumnConnect(this, scene, 0.2, 0, new BABYLON.Vector3(0, (h / 2) + 0.12, 0)));
    //  this.points.push(new ColumnConnect(this, scene, 0.2, 1, new BABYLON.Vector3(w, (h / 2) - 0.12, 0)));
    // this.points.push(new ColumnConnect(this, scene, 0.2, 1, new BABYLON.Vector3(-w, (h / 2) - 0.12, 0)));

  }
}
export { Column };
