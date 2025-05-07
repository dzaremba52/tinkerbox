import {Part, PartType} from '../../part/part';
import {Axis, UT} from '../../utils'
import { AutoPart } from '../engine/autopart';

import * as BABYLON from 'babylonjs';

class WoodCam extends AutoPart {

    radius: number = 0;
    camType: CamType;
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
    constructor(id: string, n: string, type: string, radius: number, width:number,  axis: string, scene: BABYLON.Scene) {
        super(id,n, PartType.AUTO_WOOD_CAM);
 
        //console.log("pegged gear",radius, width,pegs, pradius, plen, axis )
    this.axis = axis;
        if (type == "BUMPED")
            this.camType = CamType.BUMPED;
            
    this.radius = radius;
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

    let br = radius/3;
    let bump = BABYLON.MeshBuilder.CreateCylinder(n, {height: width, diameterTop: br, diameterBottom:br},scene);
    bump.material=material;
    bump.position = new BABYLON.Vector3(0,0,(radius/3)+2)
    this.mesh.addChild(bump)
 
    }  
    stepChildren(speed: number, clockwise: boolean) {
        //if (this.type==PartType.AUTO_WOOD_AXEL)  console.log('stepChilder',speed)
         for (var conn of this.connections) {
             let cspeed = this.computeChildSpeed(conn.part,speed)
            // conn.part.step2(cspeed, this.computeDirection(conn.part,clockwise));
         }
     }   
     
    
}
 enum CamType {
    BUMPED
 }
export {WoodCam, CamType}