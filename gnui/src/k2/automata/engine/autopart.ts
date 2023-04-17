import {Part, PartType} from '../../part/part';
import {UT} from '../../utils'
import {AutomataState} from './automataengine'
import * as BABYLON from 'babylonjs';
import {Connection} from "./connection"
class AutoPart extends Part {

    connections: Connection[] = [];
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
    step2(speed: number, clockwise : boolean) {

    }

}
export {AutoPart}