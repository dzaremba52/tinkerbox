import {Segment} from '../../animation/segment'
import {UT} from '../../utils'
import {Vector3} from 'babylonjs';
class BumpsSegment extends Segment {
    atEnd() {
        throw new Error('Method not implemented.');
    }
    getRotation(current: Vector3, speed: number): Vector3 {
        throw new Error('Method not implemented.');
    }
    p1 : Vector3;
    p2 : Vector3;
    height : number;
    SC:number = 500;
    angle : number = 0;
    da : number = 10;
    distance : number = 0;
    traveled : number = 0;
    constructor(p1 : Vector3, p2 : Vector3, t : Vector3, r: Vector3, 
     length: number,  height: number ) {
        super();
        this.p1 = p1.clone();
        this.p2 = p2.clone();
        ////this.translation = t;
        //this.rotation = r;
        this.distance = length;
        this.height = height;
        }

    reset() {
        this.traveled = 0;
        this.angle = 0;
    }
    computeSpeed(inSpeed: number): number {
        let sdelta = (this.p1.y-this.p2.y);
        let newSpeed = inSpeed+(sdelta/this.SC);
        console.log("bumps inSpeed:", inSpeed," newSpeed:",newSpeed)
        //return inSpeed;
        return newSpeed;
    }
    amtToTravel(speed: number): number {
        return speed/1;
    }
    amtToRotate(speed: number): number {
        let a = this.amtToTravel(speed)/.1
        return UT.ToRad(a);

    }
    getNextPosition(current : Vector3, speed : number) : Vector3 {
        let amt = this.amtToTravel(speed);
        this.traveled += amt;
        let newPos = UT.pointOnLine(this.p1,this.p2,this.traveled);
        let y = Math.cos(UT.ToRad(this.angle))* this.height;
        newPos.y += y;
        this.angle += this.da;
        return newPos;
    } 
    getStartPosition(): Vector3 {
        return this.p1;
    }
}

export {BumpsSegment}
