import {Segment} from './segment'
import {UT} from '../../utils'
import {Vector3} from 'babylonjs';
class BumpSegment extends Segment {
    p1 : Vector3;
    p2 : Vector3;

    SC:number = 500;

    constructor(p1 : Vector3, p2 : Vector3, t : Vector3, r: Vector3, 
        bumps: number, length: number, diameter : number, height: number, radius : number) {
        super();
        this.p1 = p1.clone();
        this.p2 = p2.clone();
        this.translation = t;
        this.rotation = r;
        this.distance = length;
        }

    computeSpeed(inSpeed: number): number {
        let sdelta = (this.p1.y-this.p2.y);
        let newSpeed = inSpeed+(sdelta/this.SC);
        //console.log("straight speed:", newSpeed)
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
    getNextPosition(current: Vector3, speed: number): Vector3 {
        throw new Error('Method not implemented.');
    }
    getStartPosition(): Vector3 {
        return this.p1;
    }
}
