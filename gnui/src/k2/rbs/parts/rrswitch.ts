import * as BABYLON from 'babylonjs';
import {Part, PartType} from '../../machine/part';
import {RU} from '../rbsutils'
import {UT} from '../../utils'
import {RBSSwitch} from './switch'
import {Segment} from '../../animation/segment'

class RBSRRSwitch extends RBSSwitch {

    constructor(id: string, n : string, length : number, diameter : number, width : number, scene : BABYLON.Scene) {
        super(id, n,PartType.RBS_GATE_SWITCH);
        this.dimension[0] = length;
        this.dimension[1] = diameter;
        this.dimension[2] = width;
        let len = length;
        let dw = (width/2)-(diameter/2);
        this.mesh = BABYLON.MeshBuilder.CreateBox(id, {height: 0.2, width: len, depth: width+diameter},scene)
        this.mesh.visibility = 0;
 
        // Left rod
        let rod = RU.create_rod(len, this.dimension[1],  scene);
        rod.rotation = new BABYLON.Vector3(0,0,1.5707);
        rod.position.z = dw;
        this.mesh.addChild(rod);

        // Right top rod
        rod = RU.create_rod(len/2, this.dimension[1],  scene);
        rod.rotation = new BABYLON.Vector3(0,0,1.5707);
        rod.position.z = -dw;
        rod.position.x = len/4;
        this.mesh.addChild(rod);

       // Right bottom rod
       let blen = (len/2)-width;
       rod = RU.create_rod(blen, this.dimension[1],  scene);
       rod.rotation = new BABYLON.Vector3(0,0,1.5707);
       rod.position.z = -dw;
       rod.position.x = -((blen/2)+width);
       this.mesh.addChild(rod);


        // Gate and Pivot
        let pivot = RU.create_bushing(0.5,0.185,scene);
        pivot.rotation = new BABYLON.Vector3(0,0,1.5707);
      
        this.mesh.addChild(pivot);

        let rlen = 1;
        rod = RU.create_rod(rlen, this.dimension[1],  scene);
        rod.rotation = new BABYLON.Vector3(0,0,1.5707);
        rod.position.x = -rlen/2;
        pivot.addChild(rod)

        rod = RU.create_rod(rlen, this.dimension[1],  scene);
        rod.rotation = new BABYLON.Vector3(0,0,1.5707);
        rod.position.x = rlen/2;
        pivot.addChild(rod)

        rod = RU.create_rod(rlen, this.dimension[1],  scene);
        rod.rotation = new BABYLON.Vector3(1.5707,0,0);
        rod.position.z = rlen/2;
        rod.setParent(pivot)
        pivot.addChild(rod)

        pivot.position.z = -0.5

//    
      //
 

    }
    create_railing(scene: BABYLON.Scene) {
        let len = this.dimension[0] * 2;
        let dw = (this.dimension[2]/2)-(this.dimension[1]/2);
 
       // Create the bottom   
       let rod = RU.create_rod(len, this.dimension[1],  scene);
       rod.rotation = new BABYLON.Vector3(0,0,1.5707);
       rod.position.z = dw;
       this.mesh.addChild(rod);

       rod = RU.create_rod(len, this.dimension[1],  scene);
       rod.rotation = new BABYLON.Vector3(0,0,1.5707);
       rod.position.z = -dw;
       this.mesh.addChild(rod)

       rod = RU.create_rod(dw*2, this.dimension[1],  scene);
       rod.rotation = new BABYLON.Vector3(1.5707,0,0);
       rod.position.x = len/2;
       this.mesh.addChild(rod)

       rod = RU.create_rod(dw*2, this.dimension[1],  scene);
       rod.rotation = new BABYLON.Vector3(1.5707,0,0);
       rod.position.x = -len/2;
       this.mesh.addChild(rod)

       // Create the back rail
       let railH = dw/1.25;
       rod = RU.create_rod(railH, this.dimension[1],  scene);
       //rod.rotation = new BABYLON.Vector3(1.5707,0,0);
       rod.position.x = -len/2;
       rod.position.y = railH/2;
       rod.position.z = -dw;
       this.mesh.addChild(rod)

       rod = RU.create_rod(railH, this.dimension[1],  scene);
       //rod.rotation = new BABYLON.Vector3(1.5707,0,0);
       rod.position.x = len/2;
       rod.position.y = railH/2;
       rod.position.z = -dw;
       this.mesh.addChild(rod)

       rod = RU.create_rod(len, this.dimension[1],  scene);
       rod.rotation = new BABYLON.Vector3(0,0,1.5707);
       rod.position.z = -dw;
       rod.position.y = railH;
       this.mesh.addChild(rod)

       for( let i = 0; i < this.dimension[0]; i++) {
           let gate = RU.create_gate(this.dimension[1],this.dimension[2], scene);
           gate.position.x = ((-2)*(i)) + (len/2-1);
           this.mesh.addChild(gate);
       }

    }


}
export {RBSRRSwitch}