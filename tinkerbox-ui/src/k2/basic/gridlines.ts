import {Part, PartType} from './part';
import * as BABYLON from 'babylonjs';
/**
 * Green River Software
 * don
 * 1/9/20
 */
class GridLines extends Part {
    constructor(n: string, w: number, l: number, size: number, scene: BABYLON.Scene) {
      super(n, PartType.BASE);
      this.dimension[0] = w;
      this.dimension[1] = l;
      this.dimension[2] = size;

     
      let x = -w/2;
      let z = -l /2;
      let ex = w/2;
      let ez = l/2;
      let path = [];
      while (x <= ex) {
          let ipath = [];
          z = -l/2;
          while(z <= ez) {
            ipath.push(new BABYLON.Vector3(x, 0, z));
            z+= size;
          }
          path.push(ipath);

          x += size;
      }
      z = -l /2;
      while (z <= ez) {
        let ipath = [];
        x = -w/2;
        while( x <= ex) {
            ipath.push(new BABYLON.Vector3(x, 0, z));   
            x += size;         
        }
        path.push(ipath);
        z += size;
      }
      let lines  = BABYLON.MeshBuilder.CreateLineSystem('lines', {lines:path}, scene);
      lines.color = new BABYLON.Color3(0.1,0.1,0.1);
      this.mesh = lines;
    }
}
export {GridLines};