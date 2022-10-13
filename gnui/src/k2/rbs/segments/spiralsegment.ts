import {Segment} from '../../animation/segment'
import {UT} from '../../utils'
import {Vector3} from 'babylonjs';

let SCz  = .1;
let SC  = 800;
class SpiralSegment extends Segment {
    reset() {
        throw new Error('Method not implemented.');
    }
    atEnd() {
        throw new Error('Method not implemented.');
    }
    getRotation(current: Vector3, speed: number): Vector3 {
        throw new Error('Method not implemented.');
    }

    p1 : Vector3;
    p2 : Vector3;
    radius : number;
    degrees : number;
    dy : number;
    dr : number;
    down : number;
    distance : number;
    traveled : number;
    rotation : Vector3;
    translation: Vector3;
     constructor(p1 : Vector3, p2 : Vector3, t : Vector3, r: Vector3, 
        radius: number, degrees: number, dy : number, dr : number) {
        super();
        this.p1 = p1.clone();
        this.p2 = p2.clone();
      //  this.translation = t;
       // this.rotation = r;
        this.radius = radius;
        this.degrees = degrees;
        this.distance = degrees;
        this.dy = dy;
        this.dr = dr;
        this.down = 0;
   //     console.log('spiral segment',p1,p2)
    //    console.log('spiral segment dy',dy,"dr",dr,"radius",radius, "degrees", degrees)
    }
    /**
     * a funtion to compute how much an object should travel this step
     */
    amtToTravel(speed : number) : number {
        return speed/1;
    }
    computeSpeed(inSpeed : number) : number {
        let sdelta = (this.p1.y-this.p2.y);
        let newSpeed = inSpeed+(sdelta/SC);
        //console.log("straight speed:", newSpeed)
        //return inSpeed;
        return newSpeed;
    }
    computeSpeedZ(inSpeed : number) : number {
        let sdelta = (this.p1.y-this.p2.y);
        sdelta = this.dy;
       // console.log("inSpeed",inSpeed,"sdelta",sdelta)
        if (sdelta == 0) {
           sdelta = -8.8;
        }
        let newSpeed = inSpeed+(sdelta/SC);
        if (newSpeed < 0) {
           newSpeed = -newSpeed;
        }
       // newSpeed = 1;
        //console.log("spiral speed:", newSpeed, sdelta)
        return newSpeed;
    }
    amtToRotate(speed : number) : number {
        let a = this.amtToTravel(speed)/.1
        return UT.ToRad(a);
    }
    getNextPosition(current : Vector3, speed : number) : Vector3 {
        let amt = this.amtToTravel(speed);
        //console.log('traveled', this.traveled, 'this.traveled-90-this.rotation.y',this.traveled-90-this.rotation.y)
        let z = Math.sin(UT.ToRad(this.traveled-90)-this.rotation.y) * this.radius;
        //let z = Math.sin(UT.ToRad(this.traveled-90) ) * this.radius;
        let x = Math.cos(UT.ToRad(this.traveled-90)-this.rotation.y) * this.radius;
        //let x = Math.cos(UT.ToRad(this.traveled-90)) * this.radius;
        let y = this.down;
        //console.log('down ',this.down)
        //console.log('getNext',x,y,z, this.translation, this.rotation.y)
        this.down += -speed*this.dy;
        this.traveled += amt;
        let newPos = new Vector3(0,0,0);
        newPos.x = x + this.translation.x;
        newPos.y = y + this.translation.y  ;
        newPos.z = z + this.translation.z ;
        this.radius = this.radius - (speed*this.dr/1);
        //console.log('spiral traveled:',this.traveled, "speed:",speed, "radius:", this.radius)
        //console.log('nextPos', newPos, this.rotation)
        return newPos;
    } 
    getStartPosition() : Vector3 {
        return this.p1;
    }

}

export {SpiralSegment} 