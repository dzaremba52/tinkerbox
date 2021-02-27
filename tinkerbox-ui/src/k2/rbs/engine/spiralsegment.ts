import {Segment} from './segment'
import {UT} from '../../utils'
import {Vector3} from 'babylonjs';

let SC  = 500;

class SpiralSegment extends Segment {

    p1 : Vector3;
    p2 : Vector3;
    radius : number;
    degrees : number;
    dy : number;
    dr : number;
    down : number;
     constructor(p1 : Vector3, p2 : Vector3, radius: number, degrees: number, dy : number, dr : number) {
        super();
        this.p1 = p1.clone();
        this.p2 = p2.clone();
        this.radius = radius;
        this.degrees = degrees;
        this.distance = degrees;
        this.dy = dy;
        this.dr = dr;
        this.down = 0;
        console.log('spiral segment',p1,p2)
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
            sdelta = -8.8;
        }
        let newSpeed = inSpeed+(sdelta/SC);
        if (newSpeed < 0) {
            newSpeed = 0;
        }
        newSpeed = 4;
        console.log(inSpeed, sdelta, newSpeed)
        return newSpeed;
    }
    amtToRotate(speed : number) : number {
        let a = this.amtToTravel(speed)/.1
        return UT.ToRad(a);
    }
    getNextPosition(current : Vector3, speed : number) : Vector3 {
        let amt = this.amtToTravel(speed);
        let z = Math.sin(UT.ToRad(this.traveled-90)) * this.radius;
        let x = Math.cos(UT.ToRad(this.traveled-90)) * this.radius;
        let y = this.down;
        this.down += -speed*this.dy;
        this.traveled += amt;
        let newPos = new Vector3(0,0,0);
        newPos.x = x +0;// + this.p1.x;
        newPos.y = y-1.2;// + this.p1.y;
        newPos.z = z-7.2 ;//+ this.p1.z;
        this.radius = this.radius - (speed*this.dr/1);
        console.log('nextPos', newPos, this.down, this.traveled, this.p1)
        return newPos;
    }

    getStartPosition() : Vector3 {
        let p = new Vector3(0,-1.2,-7.2);
        return p;
        return this.p1;
    }




}

export {SpiralSegment}