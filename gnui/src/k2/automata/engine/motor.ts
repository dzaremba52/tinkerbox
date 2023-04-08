import {Part, PartType} from '../../part/part';
import {UT} from '../../utils'

import * as BABYLON from 'babylonjs';
class Motor extends Part {
    speed : Number = 1.0;
    constructor(id: string, n: string, type:PartType) {
        super(id, n, type);
    }

    start() {

    }
    run() {

    }
    stop() {

    }

}
export {Motor}