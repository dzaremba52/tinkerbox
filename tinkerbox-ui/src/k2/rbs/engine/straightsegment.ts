import {Segment} from './segment'
import * as BABYLON from 'babylonjs';
class StraightSegment extends Segment {

    p1 : BABYLON.Vector3;
    p2 : BABYLON.Vector3;
    length : number;
    dx : number;
    dy : number;
    dz : number;
    constructor(p1 : BABYLON.Vector3, p2 : BABYLON.Vector3) {
        super();
        this.p1 = p1.clone();
        this.p2 = p2.clone();
        this.dx = p1.x - p2.x;
        this.dz  = p1.z - p2.z;
        this.length = Math.sqrt((this.dx*this.dx)+(this.dz*this.dz));
        this.dy = p2.y - p1.y;
    }

    computePoints() {
        this.points = this.length / this.speed;
    }

    nextDelta() : BABYLON.Vector3 {
        let delta = new BABYLON.Vector3(this.dx,this.dy,this.dz);
        return delta;
    }

    getStartPosition() : BABYLON.Vector3 {
        console.log('getStartPosition ', this.p1)
        return new BABYLON.Vector3(this.p1.x,this.p1.y,this.p1.z);
    }
}

export {StraightSegment}