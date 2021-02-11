import * as BABYLON from 'babylonjs';
import {UT} from '../utils'
/**
 * Green River Software
 * don
 * 2/9/21
 */
class RU {

    static color = new BABYLON.Color3(0.75,0.75,0.75);

    static create_rod( len : number, diameter : number, scene : BABYLON.Scene) {
        let mesh = BABYLON.MeshBuilder.CreateCylinder('r', {height : len, diameter : diameter}, scene);
        
 
        const material = new BABYLON.StandardMaterial('Text', scene);
        material.backFaceCulling = false;
        material.specularColor = RU.color;
        material.ambientColor = RU.color;
        material.diffuseColor = RU.color;
        mesh.material = material;
 
        return mesh;
    }

    static create_curved_rod( radius: number, diameter : number, degrees : number, scene : BABYLON.Scene) {
  
        const material = new BABYLON.StandardMaterial('Text', scene);
        material.backFaceCulling = false;
        material.specularColor = RU.color;
        material.ambientColor = RU.color;
        material.diffuseColor = RU.color;
 
        let angle = 0;
        let adelta = 1;
        var path = [];
        while (angle < degrees) {
            let x = Math.sin(UT.ToRad(angle)) * radius;
            let y = Math.cos(UT.ToRad(angle)) * radius;
            path.push(new BABYLON.Vector3(x, y, 0.0))
            angle += adelta;
        }
          var tube = BABYLON.MeshBuilder.CreateTube("tube", {path: path, radius: diameter/2, 
                sideOrientation: BABYLON.Mesh.DOUBLESIDE, updatable: false, cap: BABYLON.Mesh.CAP_ALL}, scene);
          tube.material = material;
         
      
     
  
  
        return tube;
    }
}

export {RU}