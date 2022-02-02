import * as BABYLON from 'babylonjs';
import {Part, PartType} from '../../basic/part';
import {RBSPart} from './rbspart'
import {Segment} from '../segments/segment'
class RBSSwitch extends RBSPart {

    constructor(id: string, n : string, t : PartType) {
        super(id, n,t);
    }
}
export {RBSSwitch}
