import {Segment} from './segment'
import * as BABYLON from 'babylonjs';
class StraightSegment extends Segment {

    p1 : BABYLON.Vector3;
    p2 : BABYLON.Vector3;
  
     constructor(p1 : BABYLON.Vector3, p2 : BABYLON.Vector3) {
        super();
        this.p1 = p1.clone();
        this.p2 = p2.clone();
    }

    computePoints(stride : number) {
        this.points = [];
        let dx : number = (this.p1.x - this.p2.x)/stride;
        let dy : number = (this.p1.y - this.p2.y)/stride;
        let dz : number = (this.p1.z - this.p2.z)/stride;
        let x = this.p1.x;
        let y = this.p1.y;
        let z = this.p1.z
        for (let i = 0; i <= stride; i++) {
            this.points.push(new BABYLON.Vector3(x,y,z));
            x -= dx;
            y -= dy;
            z -= dz;
            console.log(dx,dy,dz,x,y,z);
        }
   
    }

    getStartPosition() : BABYLON.Vector3 {
        return new BABYLON.Vector3(this.p1.x,this.p1.y,this.p1.z);
    }
}

export {StraightSegment}