import * as BABYLON from 'babylonjs';
import {Part, PartType} from '../../machine/part';
import {RU} from '../rbsutils'
import {UT, Axis} from '../../utils'

class RBSUStarter extends Part {

 
    depth : number = 0.5;
    outRad : number = 3;
    inRad : number = 1.75;
    constructor(id: string, n : string, mainLen : number, sideLen: number,  scene : BABYLON.Scene) {
        super(id, n, PartType.RBS_U_STARTER);
        this.dimension[0] = mainLen;
        this.dimension[1] = sideLen;
      
        this.mesh = BABYLON.MeshBuilder.CreateBox(id, {height: mainLen, width: sideLen, depth: this.depth},scene);
        this.mesh.visibility = 0;

        var rod1 = RU.create_bent_rod(mainLen, sideLen, 180, 3, 1/8, scene);
        this.mesh.addChild(rod1);

        var rod2 = RU.create_bent_rod(mainLen,sideLen,180,this.inRad,1/8,scene);
        this.mesh.addChild(rod2);

    }
  
}

export {RBSUStarter}