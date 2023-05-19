import {Part, PartType} from '../../part/part';
import {Axis, UT} from '../../utils'
import { AutoPart } from '../engine/autopart';

import * as BABYLON from 'babylonjs';

class WoodFollower extends AutoPart {

    radius: number = 0;
    followertype: string;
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
    constructor(id: string, n: string, type: string, radius: number, length:number, width:number,  axis: string, scene: BABYLON.Scene) {
        super(id,n, PartType.AUTO_WOOD_CAM);
 
        //console.log("pegged gear",radius, width,pegs, pradius, plen, axis )
    this.axis = axis;
    this.followertype = type;

            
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

    let shaft = BABYLON.MeshBuilder.CreateBox(n,{width:width, height:length},scene)
    shaft.rotation = new BABYLON.Vector3(0,0,1.57)
    shaft.material=material;
    shaft.position = new BABYLON.Vector3(-(length/2),0,0)
    this.mesh.addChild(shaft)
 
    }  
    
     
    
}

export {WoodFollower}