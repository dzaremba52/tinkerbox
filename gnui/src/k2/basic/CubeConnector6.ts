import {Part, PartType} from '../machine/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 1/13/20
 */
class CubeConnector6 extends Part {
  constructor(id: string, n: string, s: number, color: BABYLON.Color3, scene: BABYLON.Scene) {
    super(id, n, PartType.CONNECTOR);


    const box  = BABYLON.Mesh.CreateBox(this.name, s);
    const material = new BABYLON.StandardMaterial('TextPlaneMaterial', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;

    const c = BABYLON.Mesh.CreateCylinder(id, 32, s / 5, s / 5, 20, 10, scene);
    let cCSG = BABYLON.CSG.FromMesh(c);
    const cuCSG = BABYLON.CSG.FromMesh(box);
    let subCSG = cuCSG.subtract(cCSG);

    c.rotate(BABYLON.Axis.Z, Math.PI / 2,  BABYLON.Space.WORLD);
    cCSG =  BABYLON.CSG.FromMesh(c);
    subCSG = subCSG.subtract(cCSG);

    c.rotate(BABYLON.Axis.Y, Math.PI / 2,  BABYLON.Space.WORLD);
    cCSG =  BABYLON.CSG.FromMesh(c);
    subCSG = subCSG.subtract(cCSG);

    this.mesh = subCSG.toMesh('cc', material, scene, false);
    scene.removeMesh(c);
    // scene.addMesh(this.mesh);
  }
}

export {CubeConnector6};
