import {Part, PartType} from '../basic/part';
import * as BABYLON from 'babylonjs';
import {ColumnConnect} from './columnconnect';
import {UT} from '../utils'
/**
 * Green River Software
 * don
 * 1/9/20
 */
class Beam extends Part {
  points: ColumnConnect[] = [];
  constructor(id: string, n: string,  color: string,  scene: BABYLON.Scene, width : number = 2.7) {
    super(id,n, PartType.BEAM);
    this.dimension[0] = width;

    var scolor = color;
    if (scolor == null) {
      scolor = 'ff0000'
    }
    this.color = UT.getColorFromHex(scolor)
    const w = width;
    const d = 0.24;
    const h = 0.25;
    const rh = 0.2;
    const rd = 0.1;
    const zdx = 0.1;
    const box = BABYLON.MeshBuilder.CreateBox(n, {height: h, width: w, depth: d});
    const material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = this.color;
    material.ambientColor = this.color;
    material.diffuseColor = this.color;
    box.material = material;

    const rbox = BABYLON.MeshBuilder.CreateBox(id, {height: rh, width: w + 0.2, depth: rd});
    rbox.position = new BABYLON.Vector3(0, 0, -zdx);
    let subCSG =  BABYLON.CSG.FromMesh(rbox);
   // scene.addMesh(rbox);

    let finalCSG = BABYLON.CSG.FromMesh(box);
    finalCSG = finalCSG.subtract(subCSG);
    rbox.position = new BABYLON.Vector3(0, 0, zdx);
    subCSG =  BABYLON.CSG.FromMesh(rbox);
    finalCSG = finalCSG.subtract(subCSG);

    scene.removeMesh(rbox);
    scene.removeMesh(box);
    this.mesh = finalCSG.toMesh(id, material, scene, true);
    this.mesh.metadata = this;

   // this.points.push(new ColumnConnect(this, scene, 0.2, 1, new BABYLON.Vector3((w / 2) + 0.1 , (h / 2) - 0.12, 0)));
   // this.points.push(new ColumnConnect(this, scene, 0.2, 1, new BABYLON.Vector3((-w / 2) - 0.1, (h / 2) - 0.12, 0)));

  }
}
export {Beam};
