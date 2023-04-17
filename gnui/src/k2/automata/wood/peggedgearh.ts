import {Part, PartType} from '../../part/part';
import {UT} from '../../utils'
import { AutoPart } from '../engine/autopart';
import * as BABYLON from 'babylonjs';
class PeggedGearH extends AutoPart {

    rangle : number = 0;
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
    constructor(id: string, n: string, radius: number, width:number, pegs: number, pradius: number,plen: number, scene: BABYLON.Scene) {
        super(id,n, PartType.AUTO_PEGGED_GEAR_H);
 
 

    let color = new BABYLON.Color3(251/256,227/256,191/256);
    

    this.mesh = BABYLON.MeshBuilder.CreateCylinder(n, {height: width, diameterTop: radius, diameterBottom:radius},scene);

   
    this.color = color;
    const material = new BABYLON.StandardMaterial('Text', scene);
    material.backFaceCulling = true;
    material.specularColor = color;
    material.ambientColor = color;
    material.diffuseColor = color;
    this.mesh.material = material;
    //scene.addMesh(this.mesh);
    this.mesh.metadata = this;

    
    let adelta = UT.R360/pegs;
    let angle = 0;
    for (let i = 0; i < pegs; i++) {
        let peg = BABYLON.MeshBuilder.CreateCylinder(n,{height: plen, diameterTop: pradius, diameterBottom: pradius},scene)
        peg.material = material;
        peg.rotation = new BABYLON.Vector3(0,-angle,UT.R90)
        let x = Math.cos(angle)*radius/2;
        let z = Math.sin(angle)*radius/2;
        peg.position = new BABYLON.Vector3(x,0,z);
        this.mesh.addChild(peg);
        angle += adelta;

    }
    }
    step2(speed : number, clockwise: boolean) {
        console.log('peggedgear step')
        let delta = speed;
        this.mesh.rotation = new BABYLON.Vector3(0,UT.ToRad(this.rangle),0);
        if (clockwise) {
            this.rangle += delta;
            if (this.rangle > 360) this.rangle = 0;
        } else {
            this.rangle -= delta;
            if (this.rangle < -360) this.rangle = 0;
        }
        for (var conn of this.connections) {
            conn.part.step();
        }
        
    }
}

export {PeggedGearH}