import {Part, PartType} from '../machine/part';
import * as BABYLON from 'babylonjs';
import {PUT} from '../machine/partUtils'
/**
 * Green River Software
 * don
 * 1/9/20
 */
class Bushing extends Part {
  constructor(id: string, n: string, l: number, outer: number,  inner: number, scene: BABYLON.Scene) {
    super(id,n, PartType.BUSHING);
    this.dimension[0] = l;
    this.dimension[1] = outer;
    this.dimension[2] = inner;
     this.mesh = PUT.create_bushing(id,l, outer, inner, scene);
     scene.addMesh(this.mesh);
     this.mesh.metadata = this;
 
  }
}
export {Bushing};