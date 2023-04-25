import {Part, PartType} from '../../part/part';
import {Axis} from '../../utils'
import {AutomataState} from './automataengine'
import * as BABYLON from 'babylonjs';
import {Connection} from "./connection"
import {UT} from '../../utils'
class AutoPart extends Part {

    rangle : number = 0;
    connections: Connection[] = [];
    axis : string = "Y";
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
        console.log('axel step')
        let delta = speed;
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
    stepChildren(speed: number, clockwise: boolean) {
        for (var conn of this.connections) {
            conn.part.step2(speed, clockwise);
        }
    }

}
export {AutoPart}