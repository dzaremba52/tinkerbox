import * as BABYLON from 'babylonjs';
import {Part, PartType} from '../../part/part';
import { Motor } from '../../automata/engine/motor';

 
class RBSBall extends Part {


    default_image = "./assets/green.jpg"
    constructor(id: string, n : string, radius: number, image_name : string, scene : BABYLON.Scene) {
        super(id,n, PartType.RBS_BALL);
      
        
        this.mesh = BABYLON.MeshBuilder.CreateSphere(id,{diameter : radius*2}, scene);
        this.dimension[0] = radius;

        let path = this.default_image;
        if (image_name != null && image_name.length > 0) {
            path = "./assets/"+image_name;
        }
        const material = new BABYLON.StandardMaterial('Text', scene);

        material.diffuseTexture = new BABYLON.Texture(path, scene);
        material.specularTexture = new BABYLON.Texture(path, scene);
        material.emissiveTexture = new BABYLON.Texture(path, scene);
        material.ambientTexture = new BABYLON.Texture(path, scene);
        this.mesh.material = material;
    
    }
}

export {RBSBall}
