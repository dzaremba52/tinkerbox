import {Vector3} from 'babylonjs';
import * as BABYLON from 'babylonjs';
import {UT} from '../utils'
class PUT {

    static create_bushing(id: string,  l : number, outer: number, inner: number, scene : BABYLON.Scene) {
        let color = new BABYLON.Color3(0.72,0.45,0.20);

        const material = new BABYLON.StandardMaterial('Text', scene);
        material.backFaceCulling = false;
        material.specularColor = color;
        material.ambientColor = color;
        material.diffuseColor = color;
        
        var path = [
           new BABYLON.Vector3(l/2, 0, 0.0),
           new BABYLON.Vector3(-l/2, 0, 0.0)
         ];
         var tube = BABYLON.MeshBuilder.CreateTube(id, {path: path, radius: outer/2, 
               sideOrientation: BABYLON.Mesh.DOUBLESIDE, updatable: true}, scene);
      
        tube.material = material;
        return tube;
    }

}
export {PUT}
