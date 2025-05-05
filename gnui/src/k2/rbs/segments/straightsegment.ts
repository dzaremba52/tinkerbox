import {Segment} from '../../animation/segment'
import {UT} from '../../utils'
import {Vector3} from 'babylonjs';

let SC  = 1000;

class StraightSegment extends Segment {
    reset() {
        this.traveled = 0;
    }

    p1 : Vector3;
    p2 : Vector3;
    distance : number;
    traveled: number;
     constructor(p1 : Vector3, p2 : Vector3) {
        super();
        this.p1 = p1.clone();
        this.p2 = p2.clone();
        this.distance = UT.distance(p1, p2);
        this.traveled = 0;
    }

    atEnd() : boolean {
        return this.traveled > this.distance;
    }
    /**
     * a funtion to compute how much an object should travel this step
     */
    amtToTravel(speed : number) : number {
         return speed; 
    }

    computeSpeed(inSpeed : number) : number {
        let sdelta = (this.p1.y-this.p2.y);
        let newSpeed = inSpeed+(sdelta/SC);
        //console.log("straight speed:", newSpeed)
        //return inSpeed;
        return newSpeed;
    }
    amtToRotateZ(speed : number) : number {
        let a = this.amtToTravel(speed) * 30;
        console.log("amtToRotate",a)
        return UT.ToRad(a);
    }

    getRotation(current : Vector3, speed : number) : Vector3 {
        let a = this.amtToTravel(speed) * 30;
        let r = a+current._z;
        console.log('getRotation '+r)
        return new Vector3(0, UT.ToRad(a+current._z),0) ;       
    }
    getNextPosition(current : Vector3, speed : number) : Vector3 {
        let amt = this.amtToTravel(speed);
        this.traveled += amt;
        let newPos = UT.pointOnLine(this.p1,this.p2,this.traveled);

        //console.log('nextPos', newPos)
        return newPos;
    }

    getStartPosition() : Vector3 {
        return this.p1;
    }




}

export {StraightSegment}