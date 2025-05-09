import {Segment} from '../../animation/segment'
import {UT} from '../../utils'
import {Vector3} from 'babylonjs';

let SC  = 500;

class CurveSegment extends Segment {
    reset() {
        this.traveled = 0;
    }
    atEnd() {
        return this.startAngle + this.traveled > this.endAngle;
    }
    getRotation(current: Vector3, speed: number): Vector3 {
        let a = this.amtToTravel(speed)/.01
        return new Vector3(0,0, UT.ToRad(a)) ; 
    }

    p1 : Vector3;
    p2 : Vector3;
    radius : number;
    degrees : number;
    distance: number;
    traveled : number;
    speed : number;
    rotation: Vector3;
    startAngle : number;
    endAngle : number;
    position: Vector3;
     constructor(p1 : Vector3, p2 : Vector3, pos: Vector3,radius: number, degrees: number, rotate : Vector3) {
        super();
        this.p1 = p1.clone();
        this.p2 = p2.clone();
        this.radius = radius;
        this.distance = degrees;
        this.traveled =0;
        this.speed = 5;
        this.rotation = rotate;
        this.position = pos;
        this.startAngle = UT.FromRad(this.rotation.y);
        this.endAngle = this.startAngle + degrees ;
    
        console.log('position',this.position)
        console.log("curve segment rotation from ",this.startAngle,"to", this.endAngle)
    }
    /**
     * a funtion to compute how much an object should travel this step
     */
    amtToTravel(speed : number) : number {
        // let t = -1*(this.p2.y-this.p1.y)/SC;
        // if (t == 0) {
        //     t = .2;
        // }
        return speed*10;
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
        return newSpeed*10;
    }
    amtToRotate(speed : number) : number {
        let a = this.amtToTravel(speed*this.speed)/1
        return UT.ToRad(a);
    }
    getNextPosition(current : Vector3, speed : number) : Vector3 {
        let amt = this.amtToTravel(speed);
        let x = 0;
        let z = 0;
        let y = 0;
        if (this.rotation.z > 1) {
            x = (Math.sin(UT.ToRad(this.startAngle+this.traveled)) * this.radius)+this.position.x; //-this.p1.x;
            z = (Math.cos(UT.ToRad(this.startAngle+this.traveled-180)) * this.radius) + this.position.z; //-this.p1.z;
            y = this.position.y;
            x = -x + (2*this.position.x)
            this.traveled += amt;
        } else {
            x = (Math.sin(UT.ToRad(this.startAngle+this.traveled)) * this.radius)+this.position.x; //-this.p1.x;
            z = (Math.cos(UT.ToRad(this.startAngle+this.traveled+this.rotation.z)) * this.radius) + this.position.z; //-this.p1.z;
            y = this.position.y;
            this.traveled += amt;
        }
  
        let newPos = new Vector3(x,y,z)

        console.log('nextPos', newPos)
        return newPos;
    }

    getStartPosition() : Vector3 {
        if (this.rotation.z > 1) { 
            return this.p2;
        }
        return this.p1;
    }




}

export {CurveSegment}