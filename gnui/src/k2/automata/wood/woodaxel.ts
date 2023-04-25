import {Part, PartType} from '../../part/part';
import {UT} from '../../utils'
import { AutoPart } from '../engine/autopart';
import * as BABYLON from 'babylonjs';
class WoodAxel extends AutoPart {

    rangle : number = 0;
    /**
     * 
     * @param id 
     * @param n - name
     * @param radius - of the axel
     * @param length - of the axel
     * @param scene 
     */
    constructor(id: string, n: string, radius: number, length:number, axis: string, scene: BABYLON.Scene) {
        super(id,n, PartType.AUTO_WOOD_AXEL);
 
 
        this.axis = axis;
    let color = new BABYLON.Color3(251/256,227/256,191/256);
    

    this.mesh = BABYLON.MeshBuilder.CreateCylinder(n, {height: length, diameterTop: radius, diameterBottom:radius},scene);

   
    this.color = color;
    const material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = true;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;
    this.mesh.material = material;
    //scene.addMesh(this.mesh);
    this.mesh.metadata = this;

    }
 

}

export {WoodAxel}