import {Part, PartType} from '../part/part';
import * as BABYLON from 'babylonjs';
class PeggedGearH extends Part {

    /**
     * 
     * @param id 
     * @param n - name
     * @param radius - of the gear 
     * @param width - of the gear
     * @param pegs - number of pegs
     * @param plen - length of each peg
     * @param scene 
     */
    constructor(id: string, n: string, radius: number, width:number, pegs: number, plen: number, scene: BABYLON.Scene) {
        super(id,n, PartType.AUTO_PEGGED_GEAR_H);
 
 

    let color = new BABYLON.Color3(0.5,0.75,0.75);
    // @ts-ignore
    this.mesh = BABYLON.Mesh.CreateCylinder(n, width, radius, radius);

   
    this.color = color;
    const material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = false;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;
    this.mesh.material = material;
    scene.addMesh(this.mesh);
    this.mesh.metadata = this;
    }

}

export {PeggedGearH}