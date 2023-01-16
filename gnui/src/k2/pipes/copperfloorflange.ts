import {Part, PartType} from '../machine/part';
import * as BABYLON from 'babylonjs';
import { DiscardBlock } from 'babylonjs/Materials/Node/Blocks/Fragment/discardBlock';
/**
 * Green River Software
 * don
 * 1/9/20
 */
class CopperFloorFlange extends Part {
  constructor(id: string, n: string, l: number, r: number,  scene: BABYLON.Scene) {
    super(id, n, PartType.COPPER_FLOOR_FLANGE);
    
   this.dimension[0] = l;
   this.dimension[1] = r;
   let color = new BABYLON.Color3(0.72,0.45,0.20);
   this.color = color;
   const material = new BABYLON.StandardMaterial('Text', scene);
   material.backFaceCulling = false;
   material.specularColor = color;
   material.ambientColor = color;
   material.diffuseColor = color;

   var path = [
      new BABYLON.Vector3(l/2, 0, 0.0),
      new BABYLON.Vector3(-l/2, 0, 0.0)
    ];
    var tube = BABYLON.MeshBuilder.CreateTube(id, {path: path, radius: r, 
          sideOrientation: BABYLON.Mesh.DOUBLESIDE, updatable: true}, scene);
    this.mesh = tube;
    this.mesh.material = material;
    scene.addMesh(this.mesh);
    this.mesh.metadata = this;

    var disc = BABYLON.MeshBuilder.CreateDisc("disc",{radius: r});
    disc.position = new BABYLON.Vector3(l/2,0,0);
    disc.rotation = new BABYLON.Vector3(0,-1.5708,0);
    disc.material = material;
    this.mesh.addChild(disc);

    var pconn = BABYLON.MeshBuilder.CreateTube("pconn",{path: path, radius: (r/2)+0.02, 
        sideOrientation: BABYLON.Mesh.DOUBLESIDE, updatable: true}, scene);
    pconn.position = new BABYLON.Vector3(l,0,0);
    //pconn.rotation = new BABYLON.Vector3(0,-1.5708,0);
    pconn.material = material;
    this.mesh.addChild(pconn);

    }
}
export {CopperFloorFlange}