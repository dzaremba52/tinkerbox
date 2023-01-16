import {Part, PartType} from '../machine/part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 1/9/20
 */
class CopperElbow extends Part {
  constructor(id: string,n: string, l: number, r: number,  scene: BABYLON.Scene) {
    super(id, n, PartType.COPPER_ELBOW);
    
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
      new BABYLON.Vector3(l, 0, 0.0),
     new BABYLON.Vector3(0, 0, 0.0),
  //    new BABYLON.Vector3(l- (l/8),l/8, 0.0),
   //   new BABYLON.Vector3(l - (l/4),l/4, 0.0),
    //  new BABYLON.Vector3(l/8,l - (l/8), 0.0),
      new BABYLON.Vector3(0,l, 0.0)
    ];
    var tube = BABYLON.MeshBuilder.CreateTube(id, {path: path, radius: r/2, 
          sideOrientation: BABYLON.Mesh.DOUBLESIDE, updatable: true}, scene);
    this.mesh = tube;
    this.mesh.material = material;
    scene.addMesh(this.mesh);
    this.mesh.metadata = this;

  }

 

}
export {CopperElbow};