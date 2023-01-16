import {Part, PartType} from '../machine/part';
import * as BABYLON from 'babylonjs';

class Joint extends Part {
    parent : Part;

    constructor(id: string, n : string, parent: Part, color : BABYLON.Color3 ,  scene: BABYLON.Scene) {
        super(id,n, PartType.JOINT);
        this.parent = parent;
        let s = 0.5;
        if (color == null)
            color = BABYLON.Color3.FromHexString("#d3d3d3")
        this.mesh = BABYLON.Mesh.CreateBox(this.name, s);
        const material = new BABYLON.StandardMaterial('TextPlaneMaterial', scene);
        material.backFaceCulling = false;
        material.specularColor = color;
        material.ambientColor = color;
        material.diffuseColor = color;
        this.mesh.material = material;
        scene.addMesh(this.mesh);          
    }


}

export {Joint}