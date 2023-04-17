import {Part, PartType} from '../../part/part';
import {UT} from '../../utils'
import {AutomataState} from './automataengine'
import { AutoPart } from './autopart';
import * as BABYLON from 'babylonjs';
class Motor extends AutoPart {
    speed : number = 1.0;
    clockwise: boolean = true;
    state: AutomataState = AutomataState.NEW;
    constructor(id: string, n: string, type:PartType) {
        super(id, n, type);
    }

    start() {

    }
    run() {
        this.state = AutomataState.RUNNING;
    }
    stop() {
        this.state = AutomataState.STOPPED;
    }
    step() {
        console.log('motor step')
    }

}
export {Motor}