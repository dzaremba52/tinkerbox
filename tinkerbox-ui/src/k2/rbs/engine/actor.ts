import {Part} from '../../basic/part'
import * as BABYLON from 'babylonjs';

class Actor {
    part : Part;
    speed : number;
    index : number;
//    points : BABYLON.Vector3[];
    position : BABYLON.Vector3;
    constructor(part : Part) {
        this.part = part;
    }

    moveTo(v : BABYLON.Vector3) {
 //       console.log('moveTo',v);
        this.position = v.clone();
        this.part.mesh.position = v.clone();
    }

    rotate(n : number) {
        this.part.mesh.rotation.z += n;
    }
    // startSegment(points : BABYLON.Vector3[]) {
 
    //     this.index = 0;
    // }

    // step() : boolean{
    //     console.log('step',this.part.name,this.index ,this.points.length);
    //     this.moveTo(this.points[this.index]);
    //     this.index ++;
    //     return this.index < this.points.length ? false : true; 
 
    // }

    getCurrentPosition() : BABYLON.Vector3 {
        return this.part.mesh.position;
    }
 }

export {Actor}