import {Part, PartType} from '../basic/part';
import * as BABYLON from 'babylonjs';
import {UT} from '../utils'
/**
 * Green River Software
 * don
 * 10/20/20
 */
class Post extends Part {

  constructor(id: string, n: string, color: string, r: number, h: number, scene: BABYLON.Scene) {
    super(id, n, PartType.WALL);

    var scolor = color;
    if (scolor == null) {
      scolor = '#b7410e'
    }
    this.color = UT.getColorFromHex(scolor)
    
    this.dimension[0] = r;
    this.dimension[1] = h;
    var path = [
        new BABYLON.Vector3(h/2, 0, 0.0),
        new BABYLON.Vector3(-h/2, 0, 0.0)
      ];    
    this.mesh =  BABYLON.MeshBuilder.CreateTube(id, {path: path, radius: r/2, 
        sideOrientation: BABYLON.Mesh.DOUBLESIDE, updatable: true}, scene);
    
    const material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = this.color;
    material.ambientColor = this.color;
    material.diffuseColor = this.color;
    this.mesh.material = material;

    this.mesh.material = material;
    scene.addMesh(this.mesh);
    this.mesh.metadata = this;

   
 
  }
}
export {Post};