import {Part, PartType} from '../../basic/part';
import * as BABYLON from 'babylonjs';
import { DebugLayerTab } from 'babylonjs';
 
/**
 * Green River Software
 * don
 * 12/23/20
 */
class KU {
    static baseColor = BABYLON.Color3.FromHexString("#00d3d3");

    static staightBase(l : number, scene: BABYLON.Scene) :BABYLON.Mesh {
        let length = l;
        let bw = 1.2;  // base width
        let tw = 1.0;  // top width
        let bh = 0.5;
        let baseShape = [
            new BABYLON.Vector3(-bw, 0 ,0),
            new BABYLON.Vector3( -tw, bh ,0),
            new BABYLON.Vector3( tw, bh ,0),
            new BABYLON.Vector3(bw, 0 ,0),
            new BABYLON.Vector3(-bw, 0 ,0)
          ];
          let delta = 0.05;
          let l2 = l /2;
          let zpos = -(l2 ) ;
          let bpath = [];
          while (zpos <= l2) {
            bpath.push(new BABYLON.Vector3(0,0,zpos))
            zpos += delta;
          }
          let mesh = BABYLON.MeshBuilder.ExtrudeShape("rail1", {shape: baseShape, cap: BABYLON.Mesh.CAP_ALL,
            path: bpath, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
          mesh.position.y = -bh/2;
          let material = new BABYLON.StandardMaterial('Text', scene);
          material.backFaceCulling = false;
          material.specularColor = KU.baseColor;
          material.ambientColor = KU.baseColor;
          material.diffuseColor = KU.baseColor;
          mesh.material = material;
          return mesh;
    }
}

export {KU}
