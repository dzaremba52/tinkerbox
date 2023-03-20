import {Part, PartType} from '../part/part';
import * as BABYLON from 'babylonjs';
import {Engine} from '../engine'
/**
 * Green River Software
 * don
 * 1/9/20
 */
class CopperPipe extends Part {
  constructor(id: string, n: string, l: number, r: number,  scene: BABYLON.Scene) {
    super(id, n, PartType.COPPER_PIPE);
   
    console.log('CopperPipe args',n,l,r,scene);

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
    var tube = BABYLON.MeshBuilder.CreateTube(id, {path: path, radius: r/2, 
          sideOrientation: BABYLON.Mesh.DOUBLESIDE, updatable: true}, scene);
    this.mesh = tube;
    this.mesh.material = material;
    scene.addMesh(this.mesh)
    this.mesh.metadata = this;

  }

  curvePoints(l : number, t : number) {
    var path = [];
    var step = l / t;
    var a = 5;
    for (var i = -l/4; i < l/4; i += step ) {
       var t = i  / Math.PI * 4;
       var x =   Math.cos(t) + i;
       path.push(new BABYLON.Vector3(x, 0, 0 ));
    }
    return path;
 };
  radiusFunction(i : number, distance : number) {
  var t = i / Math.PI * 4 / 6;
  var radius =  Math.cos(t) + i / 15;
  //return radius;
  return 0.2;
  };

}
export {CopperPipe};