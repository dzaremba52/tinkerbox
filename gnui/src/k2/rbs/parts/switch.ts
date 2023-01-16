import * as BABYLON from 'babylonjs';
import {Part, PartType} from '../../machine/part';

import {Segment} from '../../animation/segment'
class RBSSwitch extends Part {

    constructor(id: string, n : string, t : PartType) {
        super(id, n,t);
    }
}
export {RBSSwitch}
