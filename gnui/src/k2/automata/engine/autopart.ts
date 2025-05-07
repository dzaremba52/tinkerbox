import {Part, PartType} from '../../part/part';
import {Axis} from '../../utils'
import {AutomataState} from './automataengine'
import * as BABYLON from 'babylonjs';
import {Connection} from "../../part/connection"
import {UT} from '../../utils'

class AutoPart extends Part {

    rangle : number = 0;

    axis : string = "Y";
    mult: number = 1;
    constructor(id: string, n: string, type:PartType) {
        super(id, n, type);
    }
  
    addConnection(c : Connection) {
        this.connections.push(c);
    }
    start() {

    }
    run() {
         
    }
    stop() {
        
    }
    step() {
        console.log('motor step')
    }
    step2(speed : number, clockwise: boolean) {
        //if (this.type==PartType.AUTO_WOOD_AXEL) console.log('step2',speed)
        let delta = speed * this.mult;
        let rot : BABYLON.Vector3 = this.rotation.clone();
        if (this.axis == "X"){
            rot.x =  UT.ToRad(this.rangle)+0.18;
        } else if (this.axis == "Y") {
            rot.y = UT.ToRad(this.rangle);
        } else if (this.axis == "Z") {
            rot.z = UT.ToRad(this.rangle)+0.18;
        }
  
       // console.log(this.axis,rot)
        this.setRotation(rot);
  
        if (clockwise) {
            this.rangle += delta;
            if (this.rangle > 360) this.rangle = 0;
        } else {
            this.rangle -= delta;
            if (this.rangle < -360) this.rangle = 0;
        }
        
        this.stepChildren(speed, clockwise) 
        
    }
    
    computeChildSpeed(part: Part,speed: number) : number {
        return speed;
    }
    computeDirection(part:Part, clockwise: boolean) {
        return clockwise;
    }
    stepChildren(speed: number, clockwise: boolean) {
       //if (this.type==PartType.AUTO_WOOD_AXEL)  console.log('stepChilder',speed)
        for (var conn of this.connections) {
            let cspeed = this.computeChildSpeed(conn.part,speed)
            let ap : AutoPart = conn.part as AutoPart;
            ap.step2(cspeed, this.computeDirection(conn.part,clockwise));
        }
    }

}
export {AutoPart}