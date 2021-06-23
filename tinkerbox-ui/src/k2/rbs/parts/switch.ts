import * as BABYLON from 'babylonjs';
import {Part, PartType} from '../../basic/part';
import {RBSPart} from './rbspart'
import {Segment} from '../segments/segment'
class RBSSwitch extends RBSPart {

    constructor(n : string, t : PartType) {
        super(n,t);
    }
}
export {RBSSwitch}
