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
     constructor(p1 : Vector3, p2 : Vector3, radius: number, degrees: number, dy : number, dr : number) {
        super();
        this.p1 = p1.clone();
        this.p2 = p2.clone();
        this.radius = radius;
        this.degrees = degrees;
        this.distance = degrees;
        this.dy = dy;
        this.dr = dr;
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
        newSpeed = 1;
        console.log(inSpeed, sdelta, newSpeed)
        return newSpeed;
    }
    amtToRotate(speed : number) : number {
        let a = this.amtToTravel(speed)/.01
        return UT.ToRad(a);
    }
    getNextPosition(speed : number) : Vector3 {
        let amt = this.amtToTravel(speed);
        let x = Math.sin(UT.ToRad(this.traveled)) * this.radius;
        let z = Math.cos(UT.ToRad(this.traveled)) * this.radius;
        let y = 0;
        this.traveled += amt;
        let newPos = new Vector3(x,y,z)

        //console.log('nextPos', newPos)
        return newPos;
    }

    getStartPosition() : Vector3 {
        return this.p1;
    }




}

export {SpiralSegment}