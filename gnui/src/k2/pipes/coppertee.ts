import {Part, PartType} from '../part/part';
import * as BABYLON from 'babylonjs';

/**
 * Green River Software
 * don
 * 1/9/20
 */
class CopperTee extends Part {
  constructor(id: string, n: string, l: number, t: number, r: number,  scene: BABYLON.Scene) {
    super(id, n, PartType.COPPER_TEE);
    
    console.log('CopperTee',l,t,r)
   this.dimension[0] = l;
   this.dimension[1] = t;
   this.dimension[2] = r;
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
    var tube = BABYLON.MeshBuilder.CreateTube(id, {path: path, radius: r/2, 
          sideOrientation: BABYLON.Mesh.DOUBLESIDE, updatable: true}, scene);
    this.mesh = tube;
    this.mesh.material = material;

    path = [
        new BABYLON.Vector3(0, t+r, 0.0),
        new BABYLON.Vector3(0, 0, 0.0)
      ];   
    tube = BABYLON.MeshBuilder.CreateTube("tube", {path: path, radius: r/2, 
        sideOrientation: BABYLON.Mesh.DOUBLESIDE, updatable: true}, scene);
    tube.material = material;
    this.mesh.addChild(tube);
    scene.addMesh(this.mesh);
    this.mesh.metadata = this;

  }

 

}
export {CopperTee};