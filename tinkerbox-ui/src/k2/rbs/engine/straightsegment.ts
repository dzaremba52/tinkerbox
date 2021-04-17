import {Segment} from './segment'
import {UT} from '../../utils'
import {Vector3} from 'babylonjs';

let SC  = 500;

class StraightSegment extends Segment {

    p1 : Vector3;
    p2 : Vector3;

     constructor(p1 : Vector3, p2 : Vector3) {
        super();
        this.p1 = p1.clone();
        this.p2 = p2.clone();
        this.distance = UT.distance(p1, p2);
    }
    /**
     * a funtion to compute how much an object should travel this step
     */
    amtToTravel(speed : number) : number {
        // let t = -1*(this.p2.y-this.p1.y)/SC;
        // if (t == 0) {
        //     t = .2;
        // }
        return speed;
    }

    computeSpeed(inSpeed : number) : number {
        let sdelta = (this.p1.y-this.p2.y);
        if (sdelta == 0) {
           // sdelta = -8.8;
        }
        let newSpeed = inSpeed+(sdelta/SC);
        if (newSpeed < 0) {
          //  newSpeed = 0;
        }
        //console.log("straight speed:", newSpeed)
        return newSpeed;
    }
    amtToRotate(speed : number) : number {
        let a = this.amtToTravel(speed)/.01
        return UT.ToRad(a);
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