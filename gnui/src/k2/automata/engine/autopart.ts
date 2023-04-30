import {Part, PartType} from '../../part/part';
import {Axis} from '../../utils'
import {AutomataState} from './automataengine'
import * as BABYLON from 'babylonjs';
import {Connection} from "./connection"
import {UT} from '../../utils'

class AutoPart extends Part {

    pegs : number = 0;
    rangle : number = 0;
    connections: Connection[] = [];
    axis : string = "Y";
    mult: number = 1;
    constructor(id: string, n: string, type:PartType) {
        super(id, n, type);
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
    
    computeChildSpeed(part: AutoPart,speed: number) : number {
        // (this.type==PartType.AUTO_WOOD_AXEL)  console.log("computeChildspeed  this",this.type, this.pegs, "part",part.type, part.pegs,"speed",speed)
        if (this.pegs > 0 && part.pegs > 0) {
            //let pg = <PeggedGear>part
           // console.log('computing speed',speed,speed*(this.pegs/part.pegs))
            return speed*(part.pegs/this.pegs);
        } else {
            return speed;
        }
    }
    stepChildren(speed: number, clockwise: boolean) {
       //if (this.type==PartType.AUTO_WOOD_AXEL)  console.log('stepChilder',speed)
        for (var conn of this.connections) {
            let cspeed = this.computeChildSpeed(conn.part,speed)
            conn.part.step2(cspeed, clockwise);
        }
    }

}
export {AutoPart}